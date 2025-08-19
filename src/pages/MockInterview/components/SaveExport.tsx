import React from "react";

export const downloadJSON = (data: any, filename = "interview.json") => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
};

export const SaveExportButtons: React.FC<{ dataProvider: () => any }> = ({ dataProvider }) => {
  const handleSave = () => {
    const data = dataProvider();
    downloadJSON(data, "mock-interview.json");
  };
  return (
    <div className="flex gap-2">
      <button onClick={handleSave} className="px-3 py-2 border rounded-md">Download JSON</button>
      <button onClick={() => { navigator.clipboard.writeText(JSON.stringify(dataProvider())); }} className="px-3 py-2 border rounded-md">Copy JSON</button>
    </div>
  );
};
