import { useState } from "react";

const requiredDocs = [
  { id: "id_card", label: "Government-issued ID", hint: "National ID, Passport, or Driver's License", required: true },
  { id: "passport_photo", label: "Passport Photograph", hint: "Recent clear passport photograph", required: true },
  { id: "bank_statement", label: "Bank Statement (6 months)", hint: "PDF or scanned copy", required: true },
  { id: "business_proof", label: "Proof of Business", hint: "CAC certificate or trade permit", required: false },
  { id: "utility_bill", label: "Utility Bill", hint: "Not older than 3 months", required: false },
  { id: "guarantor_form", label: "Guarantor Form", hint: "Signed and dated", required: false },
];

export default function Step4Documents({ data, onChange }) {
  const [uploaded, setUploaded] = useState(data.documents || {});

  const handleUpload = (docId, file) => {
    const updated = { ...uploaded, [docId]: { name: file.name, size: file.size, uploaded: true } };
    setUploaded(updated);
    onChange({ ...data, documents: updated });
  };

  const handleRemove = (docId) => {
    const updated = { ...uploaded };
    delete updated[docId];
    setUploaded(updated);
    onChange({ ...data, documents: updated });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-oya-dark">Document Upload</h2>
        <p className="text-sm text-oya-muted mt-0.5">Upload required documents to support this application</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-2">
        <svg className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-xs text-blue-700">Accepted formats: PDF, JPG, PNG. Maximum file size: 5MB per document. Documents are simulated for this demo.</p>
      </div>

      <div className="space-y-3">
        {requiredDocs.map((doc) => {
          const isUploaded = uploaded[doc.id]?.uploaded;
          return (
            <div key={doc.id} className={`rounded-xl border p-4 transition-all ${isUploaded ? "border-green-200 bg-green-50" : "border-gray-200 bg-white"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${isUploaded ? "bg-green-100" : "bg-gray-100"}`}>
                    {isUploaded ? (
                      <svg className="w-5 h-5 text-oya-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-oya-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-oya-dark flex items-center gap-1.5">
                      {doc.label}
                      {doc.required && <span className="text-red-500 text-xs">Required</span>}
                    </p>
                    <p className="text-xs text-oya-muted mt-0.5">{doc.hint}</p>
                    {isUploaded && (
                      <p className="text-xs text-oya-green mt-1 font-medium">✓ {uploaded[doc.id].name}</p>
                    )}
                  </div>
                </div>
                <div>
                  {isUploaded ? (
                    <button onClick={() => handleRemove(doc.id)} className="text-xs text-red-500 hover:text-red-700 font-medium transition">
                      Remove
                    </button>
                  ) : (
                    <label className="cursor-pointer text-xs bg-white border border-gray-200 hover:border-oya-green text-oya-dark px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                      Upload
                      <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => { if (e.target.files[0]) handleUpload(doc.id, e.target.files[0]); }} />
                    </label>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs text-oya-muted bg-gray-50 rounded-lg p-3">
        <span>{Object.keys(uploaded).length} of {requiredDocs.length} documents uploaded</span>
        <span className={Object.keys(uploaded).filter(k => requiredDocs.find(d => d.id === k && d.required)).length === requiredDocs.filter(d => d.required).length ? "text-oya-green font-medium" : "text-orange-500"}>
          {Object.keys(uploaded).filter(k => requiredDocs.find(d => d.id === k && d.required)).length}/{requiredDocs.filter(d => d.required).length} required docs uploaded
        </span>
      </div>
    </div>
  );
}