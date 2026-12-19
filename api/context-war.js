// Vercel runs this function each time a request arrives at /api/context-war.

module.exports = async function handler(req, res) {
  // STEP 1: Only accept POST requests (requests that send data in).
  // Anything else, such as opening the address in a browser, gets a 405 error.
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  // STEP 2: Read the request body.
  // Vercel usually converts JSON into an object for us. If it arrives as plain
  // text, we convert it ourselves.
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (e) {
      return res.status(400).json({ error: "Request body is not valid JSON." });
    }
  }
  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: "Request body is missing." });
  }

  // STEP 3: Find the case ID. We don't know the exact field name yet,
  // so we try several. The first one that exists is used.
  const caseId = body.case_id ?? body.caseId ?? body.id ?? null;

  // STEP 4: Find the question (not used yet, but we will need it later).
  const question = body.question ?? "";

  // STEP 5: Find the documents. They may come as a list like
  // [{id:"D1", text:"..."}] or as an object like {"D1": "..."}.
  // We convert both into one standard list: [{id, text}, ...].
  const rawDocs = body.documents ?? body.docs;
  const documents = [];

  if (Array.isArray(rawDocs)) {
    for (const d of rawDocs) {
      if (d && typeof d === "object") {
        const id = d.id ?? d.doc_id;
        const text = d.text ?? d.content ?? d.body ?? "";
        if (id !== undefined && id !== null) {
          documents.push({ id: String(id), text: String(text) });
        }
      }
    }
  } else if (rawDocs && typeof rawDocs === "object") {
    for (const [id, text] of Object.entries(rawDocs)) {
      documents.push({ id: String(id), text: String(text) });
    }
  }

  // STEP 6: If there are no documents, we can't answer. Return a 400 error.
  if (documents.length === 0) {
    return res.status(400).json({ error: "No documents found in the request." });
  }

  // STEP 7: Placeholder answer (no AI yet).
  // It always says "insufficient_info" and cites the first document.
  // This is a valid answer shape, so it won't be rejected as invalid.
  return res.status(200).json({
    case_id: caseId,
    decision: "insufficient_info",
    evidence: [documents[0].id],
  });
};
