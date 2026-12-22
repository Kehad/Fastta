"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { MoreVertical, Trash2, Check } from "lucide-react";

interface QrTable {
  id: number;
  name: string;
  url: string;
}

const STORE_LINK = "https://www.gofeast.fastta.com/best1";

export default function ManagerQrCodePage(): React.ReactElement {
  const [tableInput, setTableInput] = useState("");
  const [copiedId, setCopiedId] = useState<string | number | null>(null);
  const [tables, setTables] = useState<QrTable[]>(() =>
    Array.from({ length: 10 }, (_, index) => ({
      id: index + 1,
      name: `Table ${index + 1}`,
      url: `www.gofeast.fastta.com/table${index + 1}/best1`,
    })),
  );
  const [delButtonBox, setDelButtonBox] = useState(false);

  // setDelButtonBox(prev => !prev)

 const [openMenuId, setOpenMenuId] = useState<number | null>(null);

 const [qrImages, setQrImages] = useState<Record<number, string>>({});
 const handleDelButton = (id: number) => {
   setTables((prev) => prev.filter((t) => t.id !== id));
   setOpenMenuId(null);
 };
 
  useEffect(() => {
    void Promise.all(
      tables.map(
        async (table): Promise<[number, string]> => [
          table.id,
          await QRCode.toDataURL(`https://${table.url}`, {
            width: 240,
            margin: 1,
            color: { dark: "#1D2939", light: "#FFFFFF" },
          }),
        ],
      ),
    ).then((images) => setQrImages(Object.fromEntries(images)));
  }, [tables]);

  const handleCopy = (text: string, id: string | number) => {
    void navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleDownload = (dataUrl: string | undefined, filename: string) => {
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = filename;
    link.click();
  };

  const addTables = (): void => {
    const parsedNumbers = tableInput
      .split(",")
      .map((val) => parseInt(val.trim(), 10))
      .filter((num) => !Number.isNaN(num) && num > 0);

    if (parsedNumbers.length === 0) {
      const nextId =
        tables.length > 0 ? Math.max(...tables.map((t) => t.id)) + 1 : 1;
      setTables((prev) => [
        ...prev,
        {
          id: nextId,
          name: `Table ${nextId}`,
          url: `www.gofeast.fastta.com/table${nextId}/best1`,
        },
      ]);
      return;
    }

    setTables((prev) => {
      const existingIds = new Set(prev.map((t) => t.id));
      const newTables = parsedNumbers
        .filter((id) => !existingIds.has(id))
        .map((id) => ({
          id,
          name: `Table ${id}`,
          url: `www.gofeast.fastta.com/table${id}/best1`,
        }));
      return [...prev, ...newTables];
    });
    setTableInput("");
  };

  const generateRange = (end: number) => {
    setTables(
      Array.from({ length: end }, (_, index) => ({
        id: index + 1,
        name: `Table ${index + 1}`,
        url: `www.gofeast.fastta.com/table${index + 1}/best1`,
      })),
    );
  };

  const downloadStoreQr = async () => {
    const url = await QRCode.toDataURL(STORE_LINK, {
      width: 300,
      margin: 1,
      color: { dark: "#1D2939", light: "#FFFFFF" },
    });
    handleDownload(url, "store-main-qr.png");
  };

  return (
    <div className="space-y-6">
      {/* Store Main Link Banner */}
      <section className="rounded-xl border border-[#F2F4F7] bg-[#F9FAFB]/70 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[18px] font-bold text-[#1D2939]">
              Store main link
            </h2>
            <a
              href={STORE_LINK}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block text-[14px] font-medium text-[#0B84F3] hover:underline"
            >
              {STORE_LINK}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void downloadStoreQr()}
              className="h-9 rounded-lg bg-[#0B84F3] px-4 text-[16px] font-semibold text-white transition hover:bg-[#0973d6]"
            >
              Download QR code
            </button>
            <button
              type="button"
              onClick={() => handleCopy(STORE_LINK, "store")}
              className="h-9 rounded-lg bg-[#E11D74] px-4 text-[16px] font-semibold text-white transition hover:bg-[#be1861]"
            >
              {copiedId === "store" ? "Copied!" : "Copy Store link"}
            </button>
          </div>
        </div>
      </section>

      {/* Table-Specific QR Codes */}
      <section>
        <h2 className="text-[18px] font-bold text-[#1D2939]">
          Table-Specific QR Codes
        </h2>
        <p className="mt-1 max-w-[360px] text-[14px] leading-relaxed text-[#667085]">
          Generate unique QR codes for each table. Scanning pre-fills the table
          number for customer orders.
        </p>

        {/* Controls Row */}
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <label className="block text-[13px] font-semibold text-[#344054]">
              Enter table number
            </label>
            <div className="mt-1.5 flex items-center gap-3">
              <input
                type="text"
                value={tableInput}
                onChange={(e) => setTableInput(e.target.value)}
                placeholder="e.g. 1,2,3,4,5..."
                className="h-12 w-[220px] rounded-lg border border-[#E4E7EC] bg-white px-3 text-[14px] text-[#101828] placeholder:text-[#98A2B3] outline-none focus:border-[#0B84F3]"
              />
              <button
                type="button"
                onClick={addTables}
                className="h-12 rounded-lg bg-[#0B84F3] px-4 text-[16px] font-semibold text-white transition hover:bg-[#0973d6]"
              >
                Add table
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => generateRange(5)}
              className="h-12 rounded-lg border border-[#EAECF0] bg-white px-3.5 text-[14px] font-medium text-[#98A2B3] transition hover:border-[#D0D5DD] hover:text-[#475467]"
            >
              + Generate Table 1-5
            </button>
            <button
              type="button"
              onClick={() => generateRange(10)}
              className="h-12 rounded-lg border border-[#EAECF0] bg-white px-3.5 text-[14px] font-medium text-[#98A2B3] transition hover:border-[#D0D5DD] hover:text-[#475467]"
            >
              + Generate Table 1-10
            </button>
          </div>
        </div>

        {/* QR Cards Grid */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {tables.map((table) => (
            <article
              key={table.id}
              className="relative rounded-xl border border-[#EAECF0] bg-white p-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between">
  <span className="rounded-md bg-[#F2F4F7] px-2.5 py-1 text-[14px] font-semibold text-[#344054]">
    {table.name}
  </span>
  <button
    type="button"
    onClick={() =>
      setOpenMenuId((prev) => (prev === table.id ? null : table.id))
    }
    title="Table options"
    className="rounded p-1 text-[#475467] hover:bg-[#F2F4F7] hover:text-[#101828]"
  >
    <MoreVertical className="h-3.5 w-3.5" />
  </button>
</div>

              <div className="mt-4 flex justify-center">
                {qrImages[table.id] ? (
                  <img
                    src={qrImages[table.id]}
                    alt={`QR code for ${table.name}`}
                    className="h-24 w-24 object-contain"
                  />
                ) : (
                  <div className="h-24 w-24 rounded-md bg-[#F2F4F7]" />
                )}
              </div>

              <p className="mt-3 px-1 text-center text-[14px] leading-tight break-all text-[#667085]">
                {table.url}
              </p>

              <div className="mt-3.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleDownload(
                      qrImages[table.id],
                      `table-${table.id}-qr.png`,
                    )
                  }
                  className="h-7 flex-1 rounded-md bg-[#0B84F3] px-2 text-[12px] font-semibold text-white transition hover:bg-[#0973d6]"
                >
                  Download QR
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(`https://${table.url}`, table.id)}
                  className="flex h-7 flex-1 items-center justify-center gap-1 rounded-md text-[12px] font-semibold text-[#344054] transition hover:bg-[#F9FAFB]"
                >
                  {copiedId === table.id ? (
                    <>
                      <Check className="h-3 w-3 text-[#12B76A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    "Copy link"
                  )}
                </button>
              </div>

              {openMenuId === table.id && (
  <button
    type="button"
    onClick={() => handleDelButton(table.id)}
    className="absolute right-3 top-10 z-10 flex h-9 items-center gap-1.5 rounded-lg border border-[#EAECF0] bg-white px-4 text-[14px] font-semibold text-[#F04438] shadow-md transition hover:bg-[#FEF3F2]"
  >
    <Trash2 className="h-3.5 w-3.5" />
    <span>Delete table</span>
  </button>
)}
            </article>
          ))}
        </div>

        {/* Delete All Tables Button */}
        {tables.length > 0 && (
          <div className="mt-6 flex justify-start sm:pl-[21%]">
            <button
              type="button"
              onClick={() => setTables([])}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-[#F2F4F7] bg-white px-4 text-[14px] font-semibold text-[#F04438] shadow-2xs transition hover:bg-[#FEF3F2]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete table</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
