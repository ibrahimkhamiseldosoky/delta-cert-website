/* Delta Cert — certificate verifier.
   Looks up a certificate number in the demo register (js/certificates.js) and
   displays the record together with its PDF from /cert/pdf/<number>.pdf.

   This is a static demonstration. No request leaves the browser. */

(() => {
    "use strict";

    /* Asset URLs are written relative to the site root so they keep working
       when the site is hosted from a sub-path, as GitHub Pages project sites
       are (https://user.github.io/repo-name/). */
    const scriptUrl = document.currentScript
        ? document.currentScript.src
        : window.location.href;
    const SITE_ROOT = new URL("../", scriptUrl);
    const siteUrl = (path) => new URL(String(path).replace(/^\/+/, ""), SITE_ROOT).href;

    const form = document.querySelector("[data-verify-form]");
    if (!form) return;

    const input = form.querySelector("#certificate-number");
    const fieldError = document.getElementById("certificate-number-error");
    const output = document.querySelector("[data-verify-output]");
    const demoList = document.querySelector("[data-demo-records]");
    const records = Array.isArray(window.DELTA_CERT_CERTIFICATES)
        ? window.DELTA_CERT_CERTIFICATES
        : [];

    const STATUS_LABELS = {
        valid: "Valid",
        expired: "Expired",
        suspended: "Suspended",
        withdrawn: "Withdrawn"
    };

    let lookupToken = 0;

    /* ------------------------------------------------------------------
       Helpers
       ------------------------------------------------------------------ */
    const normalize = (value) => String(value || "").replace(/[^0-9]/g, "").slice(0, 12);

    const formatDate = (isoDate) => {
        const date = new Date(`${isoDate}T00:00:00`);
        if (Number.isNaN(date.getTime())) return isoDate;
        return date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    };

    const element = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
    };

    const clear = (node) => {
        while (node.firstChild) node.removeChild(node.firstChild);
    };

    const setFieldError = (message) => {
        if (fieldError) fieldError.textContent = message || "";
        if (input) {
            input.setAttribute("aria-invalid", message ? "true" : "false");
        }
    };

    const findRecord = (number) =>
        records.find((record) => String(record.number) === number) || null;

    const statusLabel = (status) => STATUS_LABELS[status] || "Recorded";

    /* ------------------------------------------------------------------
       Certificate PDF viewer
       The PDF at /cert/pdf/<number>.pdf is fetched and drawn page by page
       on a canvas, so the document itself appears in the page.
       ------------------------------------------------------------------ */
    let pdfjsModule = null;
    const loadPdfJs = () => {
        if (!pdfjsModule) {
            pdfjsModule = import(siteUrl("js/vendor/pdfjs/pdf.min.js")).then((pdfjs) => {
                pdfjs.GlobalWorkerOptions.workerSrc = siteUrl("js/vendor/pdfjs/pdf.worker.min.js");
                return pdfjs;
            });
        }
        return pdfjsModule;
    };

    const certificatePdf = (record) => {
        const stage = element("div", "pdf-viewer__stage");
        const pages = element("div", "pdf-viewer__pages");
        const status = element("p", "pdf-viewer__status", "Loading certificate PDF…");
        stage.appendChild(pages);
        stage.appendChild(status);

        const render = async (attempt = 1) => {
            try {
                const pdfjs = await loadPdfJs();
                const pdf = await pdfjs.getDocument(siteUrl(record.pdf)).promise;
                const width = pages.clientWidth > 60 ? pages.clientWidth : 640;
                const ratio = Math.min(window.devicePixelRatio || 1, 2);

                pages.textContent = "";
                for (let n = 1; n <= pdf.numPages; n += 1) {
                    const page = await pdf.getPage(n);
                    const base = page.getViewport({ scale: 1 });
                    const viewport = page.getViewport({ scale: (width / base.width) * ratio });
                    const canvas = element("canvas", "pdf-viewer__canvas");
                    canvas.width = Math.round(viewport.width);
                    canvas.height = Math.round(viewport.height);
                    canvas.setAttribute("role", "img");
                    canvas.setAttribute(
                        "aria-label",
                        `Certificate ${record.number}, page ${n} of ${pdf.numPages}`
                    );
                    pages.appendChild(canvas);
                    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
                }

                status.textContent = pdf.numPages > 1 ? `Page 1 of ${pdf.numPages}` : "";
            } catch (error) {
                if (attempt < 2) {
                    window.setTimeout(() => render(attempt + 1), 700);
                    return;
                }
                status.textContent =
                    "The PDF could not be displayed here. Use “Open PDF” to view the file.";
            }
        };

        /* Start after the panel has been laid out. */
        window.setTimeout(render, 0);
        return stage;
    };

    /* ------------------------------------------------------------------
       Result rendering
       ------------------------------------------------------------------ */
    const renderPlaceholder = () => {
        clear(output);
        const box = element("div", "verify-placeholder");
        box.appendChild(element("p", null, "Enter a certificate number above to view the certificate record and its PDF."));
        output.appendChild(box);
    };

    const renderLoading = (number) => {
        clear(output);
        const box = element("div", "verify-placeholder verify-placeholder--loading");
        box.appendChild(element("span", "verify-spinner"));
        box.appendChild(element("p", null, `Checking certificate ${number}…`));
        output.appendChild(box);
        output.setAttribute("aria-busy", "true");
    };

    const renderNotFound = (number) => {
        clear(output);
        output.setAttribute("aria-busy", "false");

        const card = element("div", "result-card result-card--error");
        const head = element("div", "result-card__head");
        head.appendChild(element("span", "badge badge--error", "Not found"));
        head.appendChild(element("p", "result-card__number", `Certificate ${number}`));
        card.appendChild(head);

        card.appendChild(element("h2", null, "No certificate matches that number"));
        card.appendChild(
            element(
                "p",
                null,
                "We could not find this number in the demo register. Check the number printed on the certificate and try again."
            )
        );

        const actions = element("div", "result-card__actions");
        const mail = element("a", "btn btn--primary btn--small", "Ask Delta Cert to check");
        mail.href =
            "mailto:info@example.com?subject=" +
            encodeURIComponent(`Certificate verification request — ${number}`);
        actions.appendChild(mail);
        card.appendChild(actions);

        output.appendChild(card);
    };

    const renderRecord = (record) => {
        clear(output);
        output.setAttribute("aria-busy", "false");

        const status = record.status || "valid";
        const card = element("div", "result-card");

        const head = element("div", "result-card__head");
        head.appendChild(element("span", `badge badge--${status}`, statusLabel(status)));
        head.appendChild(element("p", "result-card__number", `Certificate ${record.number}`));
        card.appendChild(head);

        card.appendChild(element("h2", null, record.holder));
        card.appendChild(
            element("p", "result-card__standard", `${record.standard} — ${record.scheme}`)
        );

        if (record.statusNote) {
            const note = element(
                "div",
                status === "valid" ? "notice" : "notice notice--warning",
                null
            );
            note.appendChild(element("p", null, record.statusNote));
            card.appendChild(note);
        }

        const details = element("dl", "result-grid");
        const rows = [
            ["Certificate number", record.number],
            ["Certified organization", record.holder],
            ["Standard", record.standard],
            ["Scope", record.scope],
            ["Site(s)", record.sites],
            ["Issue date", formatDate(record.issued)],
            ["Expiry date", formatDate(record.expires)],
            ["Status", statusLabel(status)]
        ];

        rows.forEach(([label, value]) => {
            const item = element(
                "div",
                label === "Scope" ? "result-grid__item result-grid__item--wide" : "result-grid__item"
            );
            item.appendChild(element("dt", null, label));
            item.appendChild(element("dd", null, value));
            details.appendChild(item);
        });
        card.appendChild(details);

        const viewer = element("div", "pdf-viewer");
        const viewerHead = element("div", "pdf-viewer__head");
        viewerHead.appendChild(element("h3", null, "Certificate PDF"));

        const viewerActions = element("div", "pdf-viewer__actions");
        const openLink = element("a", "btn btn--secondary btn--small", "Open PDF");
        openLink.href = siteUrl(record.pdf);
        openLink.target = "_blank";
        openLink.rel = "noopener";
        const downloadLink = element("a", "btn btn--primary btn--small", "Download PDF");
        downloadLink.href = siteUrl(record.pdf);
        downloadLink.setAttribute("download", `${record.number}.pdf`);
        viewerActions.appendChild(openLink);
        viewerActions.appendChild(downloadLink);
        viewerHead.appendChild(viewerActions);
        viewer.appendChild(viewerHead);

        viewer.appendChild(certificatePdf(record));

        viewer.appendChild(
            element(
                "p",
                "pdf-viewer__fallback",
                `Displaying cert/pdf/${record.number}.pdf. If your browser cannot show PDFs inline, use “Open PDF” to view the file in a new tab.`
            )
        );
        card.appendChild(viewer);

        output.appendChild(card);
    };

    /* ------------------------------------------------------------------
       Lookup
       ------------------------------------------------------------------ */
    const lookup = (rawNumber, options = {}) => {
        const number = normalize(rawNumber);
        const token = ++lookupToken;

        if (!number) {
            setFieldError("Enter the certificate number printed on the certificate.");
            input.focus();
            return;
        }

        setFieldError("");
        input.value = number;

        if (options.updateUrl !== false) {
            const url = new URL(window.location.href);
            url.searchParams.set("cert", number);
            window.history.replaceState(null, "", url);
        }

        if (options.instant) {
            const record = findRecord(number);
            record ? renderRecord(record) : renderNotFound(number);
            return;
        }

        renderLoading(number);
        window.setTimeout(() => {
            if (token !== lookupToken) return;
            const record = findRecord(number);
            record ? renderRecord(record) : renderNotFound(number);
        }, 350);
    };

    /* ------------------------------------------------------------------
       Events
       ------------------------------------------------------------------ */
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        lookup(input.value);
    });

    input.addEventListener("input", () => {
        const cleaned = normalize(input.value);
        if (input.value !== cleaned) input.value = cleaned;
        if (fieldError && fieldError.textContent) setFieldError("");
    });

    /* ------------------------------------------------------------------
       Demo record shortcuts
       ------------------------------------------------------------------ */
    if (demoList) {
        if (!records.length) {
            demoList.appendChild(
                element("p", "demo-records__empty", "No demo records are loaded.")
            );
        } else {
            records.forEach((record) => {
                const button = element("button", "demo-record");
                button.type = "button";
                button.setAttribute("data-cert", record.number);
                button.appendChild(element("span", "demo-record__number", record.number));
                button.appendChild(element("span", "demo-record__meta", `${record.holder} · ${record.standard}`));
                button.addEventListener("click", () => {
                    lookup(record.number);
                    input.focus({ preventScroll: true });
                });
                demoList.appendChild(button);
            });
        }
    }

    /* ------------------------------------------------------------------
       Deep link: /certified-company-search/?cert=12345678
       ------------------------------------------------------------------ */
    const params = new URLSearchParams(window.location.search);
    const linked = normalize(params.get("cert"));
    if (linked) {
        input.value = linked;
        lookup(linked, { instant: true, updateUrl: false });
    } else {
        renderPlaceholder();
    }
})();
