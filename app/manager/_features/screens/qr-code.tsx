"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { MoreHorizontal, Copy, Download, Trash2 } from "lucide-react";

interface QrTable {
  id: number;
  name: string;
  url: string;
}

export default function ManagerQrCodePage(): React.ReactElement {
  const [tableCount, setTableCount] = useState(1);
  const [tables, setTables] = useState<QrTable[]>(() =>
    Array.from({ length: 10 }, (_, index) => ({
      id: index + 1,
      name: "Table 1",
      url: `http://www.gofastta.com/table/${index + 1}`,
    })),
  );
  const [qrImages, setQrImages] = useState<Record<number, string>>({});

  useEffect(() => {
    void Promise.all(
      tables.map(async (table): Promise<[number, string]> => [
        table.id,
        await QRCode.toDataURL(table.url, {
          width: 240,
          margin: 1,
          color: { dark: "#1A1A1A", light: "#FFFFFF" },
        }),
      ]),
    ).then((images) => setQrImages(Object.fromEntries(images)));
  }, [tables]);

  const addTables = (): void => {
    const count = Math.max(1, Number(tableCount) || 1);
    setTables((previous) => {
      const nextId = previous.length + 1;
      return [
        ...previous,
        ...Array.from({ length: count }, (_, index) => ({
          id: nextId + index,
          name: `Table ${nextId + index}`,
          url: `http://www.gofastta.com/table/${nextId + index}`,
        })),
      ];
    });
  };

  return (
    <div className="space-y-4">
      <section className="rounded-lg border border-[#EDF0F4] bg-white p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[10px] font-extrabold text-[#344054]">Store main link</h2>
            <p className="mt-1 text-[8px] text-[#0084FF]">https://www.gofastta.com/table/restaurant</p>
          </div>
          <div className="flex gap-2">
            <button type="button" className="h-8 rounded-md bg-[#0084FF] px-3 text-[8px] font-bold text-white">Download QR code</button>
            <button type="button" className="h-8 rounded-md bg-[#F24A73] px-3 text-[8px] font-bold text-white">Copy Store link</button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-[10px] font-extrabold text-[#344054]">Table-Specific QR Codes</h2>
        <p className="mt-1 text-[8px] text-[#667085]">Generate unique QR codes for each table. Scanning pre-fills the table number for customer orders.</p>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              value={tableCount}
              onChange={(event) => setTableCount(Number(event.target.value))}
              placeholder="e.g. 123, 4, 5..."
              className="h-8 w-44 rounded-md border border-[#E7EBF0] bg-white px-3 text-[8px] outline-none"
            />
            <button type="button" onClick={addTables} className="h-8 rounded-md bg-[#0084FF] px-3 text-[8px] font-bold text-white">Add table</button>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button type="button" className="h-7 rounded-md border border-[#E7EBF0] bg-white px-2 text-[8px] text-[#667085]">&lt; Generate Table 1-5</button>
            <button type="button" className="h-7 rounded-md border border-[#E7EBF0] bg-white px-2 text-[8px] text-[#667085]">&lt; Generate Table 1-10</button>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {tables.map((table) => (
            <article key={table.id} className="rounded-lg border border-[#EDF0F4] bg-white p-3">
              <div className="flex items-center justify-between"><p className="text-[9px] font-bold text-[#344054]">Table {table.id}</p><MoreHorizontal className="h-3.5 w-3.5 text-[#98A2B3]" /></div>
              <div className="mt-3 flex justify-center">
                {qrImages[table.id] ? (
                  <img src={qrImages[table.id]} alt={`QR code for ${table.name}`} className="h-24 w-24 object-contain" />
                ) : (
                  <div className="h-24 w-24 rounded-md bg-[#F2F4F7]" />
                )}
              </div>
              <p className="mt-2 truncate text-center text-[7px] text-[#98A2B3]">{table.url}</p>
              <p className="mt-1 text-center text-[7px] text-[#98A2B3]">Table/{table.id}</p>
              <div className="mt-2 flex gap-1">
                <button type="button" className="flex h-7 flex-1 items-center justify-center gap-1 rounded-md bg-[#0084FF] text-[7px] font-bold text-white"><Download className="h-3 w-3" />Download QR</button>
                <button type="button" className="flex h-7 flex-1 items-center justify-center gap-1 rounded-md border border-[#E7EBF0] text-[7px] font-bold text-[#667085]"><Copy className="h-3 w-3" />Copy link</button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <button type="button" onClick={() => setTables([])} className="flex h-7 items-center gap-1 rounded-md border border-[#F7C7D2] px-3 text-[8px] font-bold text-[#F24A73]"><Trash2 className="h-3 w-3" />Delete table</button>
        </div>
      </section>
    </div>
  );
}
