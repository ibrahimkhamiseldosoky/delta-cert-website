/* Delta Cert — demo certificate register.
   --------------------------------------------------------------------------
   MOCK DATA ONLY. This file exists so the verifier can be demonstrated to a
   client before a real certificate register is connected. Replace the entries
   below (or point verify.js at a real API) before publishing the site.

   Each record maps to a PDF in /cert/pdf/<number>.pdf.
   -------------------------------------------------------------------------- */

window.DELTA_CERT_CERTIFICATES = [
    {
        number: "12345678",
        holder: "Nile Delta Foods LLC",
        standard: "DCS 22000:2018",
        scheme: "Food safety management system",
        scope: "Processing, packing and distribution of frozen vegetables, fresh-cut salads and chilled ready meals.",
        sites: "Alexandria, Egypt",
        issued: "2025-03-14",
        expires: "2028-03-13",
        status: "valid",
        statusNote: "",
        pdf: "/cert/pdf/12345678.pdf"
    },
    {
        number: "23456789",
        holder: "Precision Components Ltd.",
        standard: "DCS 9001:2015",
        scheme: "Quality management system",
        scope: "Design and manufacture of machined components for automotive and industrial equipment.",
        sites: "Sheffield, United Kingdom",
        issued: "2024-09-02",
        expires: "2027-09-01",
        status: "valid",
        statusNote: "",
        pdf: "/cert/pdf/23456789.pdf"
    },
    {
        number: "34567890",
        holder: "Northwind Logistics Group",
        standard: "DCS 14001:2015",
        scheme: "Environmental management system",
        scope: "Freight forwarding, warehousing and distribution services.",
        sites: "Rotterdam, Netherlands",
        issued: "2022-06-20",
        expires: "2025-06-19",
        status: "expired",
        statusNote: "This certificate expired on 19 June 2025 and is no longer valid. Contact Delta Cert for the current certification status of this organization.",
        pdf: "/cert/pdf/34567890.pdf"
    },
    {
        number: "45678901",
        holder: "Cairo Digital Systems",
        standard: "DCS 27001:2022",
        scheme: "Information security management system",
        scope: "Hosting, software development and managed IT support services.",
        sites: "Cairo, Egypt",
        issued: "2024-11-05",
        expires: "2027-11-04",
        status: "suspended",
        statusNote: "This certification is currently suspended pending a surveillance audit. Do not rely on this record as evidence of certification until Delta Cert confirms the outcome in writing.",
        pdf: "/cert/pdf/45678901.pdf"
    }
];
