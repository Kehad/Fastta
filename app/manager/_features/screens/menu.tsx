"use client";

import { useState, useContext, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Grid2X2,
  List,
  Plus,
  ArrowUp,
  ArrowDown,
  MoreVertical,
  GripVertical,
  ImagePlus,
} from "lucide-react";
import { DataTable, Modal } from "@/components";
import { RootState } from "@/store";
import {
  CatalogItem,
  Catalog,
  isAvailable,
  setCatalog,
} from "@/store/managerSlice";
import { ManagerSearch } from "@manager/components/ManagerLayout";
import { money } from "@manager/components/OrdersTable";

function DragHandle<T>({
  row,
  rows,
  save,
}: {
  row: T;
  rows: T[];
  save: (next: T[]) => void;
}) {
  return (
    <span
      draggable
      title="Drag onto another handle to reorder"
      className="cursor-grab text-[#98A2B3]"
      onDragStart={(e) =>
        e.dataTransfer.setData(
          "application/x-fastta-index",
          String(rows.indexOf(row))
        )
      }
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const value = e.dataTransfer.getData("application/x-fastta-index");
        if (!value || !rows[Number(value)]) return;
        const next = rows.slice();
        next.splice(rows.indexOf(row), 0, next.splice(Number(value), 1)[0]);
        save(next);
      }}
    >
      <GripVertical size={16} />
    </span>
  );
}
const primary =
  "inline-flex items-center justify-center gap-1 rounded-lg bg-[#0084FF] px-3 py-2 font-semibold text-white hover:bg-blue-600 disabled:opacity-50";
const field = "mt-1.5 h-10 w-full rounded-lg border bg-white p-2 font-normal";
const tab = (active: boolean) =>
  active ? primary : "rounded-lg px-3 py-2 hover:bg-blue-50";
const placeholder = "/food-placeholder.svg";

function Availability({
  name,
  checked,
  toggle,
  disabled = false,
}: {
  name: string;
  checked: boolean;
  toggle: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      role="switch"
      aria-label={name + " availability"}
      aria-checked={checked}
      disabled={disabled}
      onClick={toggle}
      className="flex items-center gap-2 whitespace-nowrap text-xs disabled:opacity-60"
    >
      <span
        className={`flex h-6 w-11 items-center rounded-full p-1 ${
          checked ? "justify-end bg-[#0E9F6E]" : "bg-[#FEF3C7]"
        }`}
      >
        <span className="h-4 w-4 rounded-full bg-white" />
      </span>
      <span className={checked ? "text-[#0E9F6E]" : "text-[#F59E0B]"}>
        {disabled ? "Category off" : checked ? "Available" : "Out of stock"}
      </span>
    </button>
  );
}

function Actions<T>({
  row,
  rows,
  edit,
  remove,
  reorder,
}: {
  row: T;
  rows: T[];
  edit: () => void;
  remove: () => void;
  reorder: (rows: T[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const index = rows.indexOf(row);
  function move(delta: number) {
    const next = rows.slice();
    next.splice(index, 1);
    next.splice(index + delta, 0, row);
    reorder(next);
  }
  return (
    <div className="flex items-center justify-end gap-3 text-xs font-semibold">
      <button className="hover:text-[#0084FF]" onClick={edit}>
        Edit
      </button>
      <button aria-label="More actions" onClick={() => setOpen(true)}>
        <MoreVertical size={16} />
      </button>
      <Modal isOpen={open} onClose={() => setOpen(false)} className="bg-white">
        <div className="grid gap-4 text-left text-sm">
          <button
            disabled={!index}
            className="flex gap-2 disabled:opacity-30"
            onClick={() => {
              move(-1);
              setOpen(false);
            }}
          >
            <ArrowUp size={16} />
            Move up
          </button>
          <button
            disabled={index === rows.length - 1}
            className="flex gap-2 disabled:opacity-30"
            onClick={() => {
              move(1);
              setOpen(false);
            }}
          >
            <ArrowDown size={16} />
            Move down
          </button>
          <button
            className="text-red-600"
            onClick={() => {
              setOpen(false);
              remove();
            }}
          >
            Delete
          </button>
          <button onClick={() => setOpen(false)}>Cancel</button>
        </div>
      </Modal>
    </div>
  );
}

export default function ManagerMenuPage() {
  const catalog = useSelector((s: RootState) => s.manager.catalog);
  const { items, categories } = catalog;
  const dispatch = useDispatch();
  const save = (changes: Partial<Catalog>) =>
    dispatch(setCatalog({ ...catalog, ...changes }));
  const query = useContext(ManagerSearch);
  const [showCategories, setShowCategories] = useState(false);
  const [grid, setGrid] = useState(false);
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState("");
  const [categoryEdit, setCategoryEdit] = useState<string | null>(null);
  const [editing, setEditing] = useState<CatalogItem>();
  const [revision, setRevision] = useState(0);
  const editor = useRef<HTMLDivElement>(null);
  const matches = items.filter(
    (i) =>
      (!category || i.category === category) &&
      [i.name, i.category, i.description]
        .join(" ")
        .toLowerCase()
        .includes(query)
  );
  const available = matches.filter((i) => isAvailable(i, catalog)).length;
  const visible = matches.filter(
    (i) =>
      filter === "All" || isAvailable(i, catalog) === (filter === "Available")
  );
  const categoryRows = categories.filter((c) =>
    c.name.toLowerCase().includes(query)
  );
  function stock(item: CatalogItem) {
    return (
      <Availability
        name={item.name}
        checked={isAvailable(item, catalog)}
        disabled={!categories.find((c) => c.name === item.category)?.available}
        toggle={() =>
          save({
            items: items.map((i) =>
              i === item ? { ...i, available: !i.available } : i
            ),
          })
        }
      />
    );
  }
  function actions(item: CatalogItem) {
    return (
      <Actions
        row={item}
        rows={items}
        reorder={(items) => save({ items })}
        edit={() => {
          setEditing(item);
          editor.current?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        }}
        remove={() => {
          if (confirm("Delete " + item.name + "?")) {
            save({ items: items.filter((i) => i !== item) });
            if (editing?.id === item.id) setEditing(undefined);
          }
        }}
      />
    );
  }
  function submitCategory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name")).trim();
    if (
      !name ||
      name.toLowerCase() === "popular" ||
      categories.some(
        (c) =>
          c.name !== categoryEdit && c.name.toLowerCase() === name.toLowerCase()
      )
    )
      return alert("Choose a unique category name. Popular is reserved.");
    if (categoryEdit) {
      save({
        categories: categories.map((c) =>
          c.name === categoryEdit ? { ...c, name } : c
        ),
        items: items.map((i) =>
          i.category === categoryEdit ? { ...i, category: name } : i
        ),
      });
      if (category === categoryEdit) setCategory(name);
    } else save({ categories: [...categories, { name, available: true }] });
    e.currentTarget.reset();
    setCategoryEdit(null);
  }
  const tabs = (
    <div className="rounded-xl border bg-white p-1">
      <button
        className={tab(!showCategories)}
        onClick={() => setShowCategories(false)}
      >
        Items ({items.length})
      </button>
      <button
        className={tab(showCategories)}
        onClick={() => {
          setEditing(undefined);
          setShowCategories(true);
        }}
      >
        Categories ({categories.length})
      </button>
    </div>
  );
  const addCategory = (
    <button className={primary} onClick={() => setCategoryEdit("")}>
      <Plus size={16} />
      Add new category
    </button>
  );
  return (
    <div className="min-h-screen bg-[#F9FAFB] p-4 font-sans text-sm text-[#101828]">
      {showCategories ? (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
          <section className="min-w-0 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              {tabs}
              {addCategory}
            </div>
            <div className="overflow-hidden rounded-xl border border-[#EAECF0] bg-white">
              <h2 className="flex h-12 items-center border-b px-4 font-bold">
                All categories ({categoryRows.length})
              </h2>
              <DataTable
                key={query}
                label="Categories"
                rows={categoryRows}
                rowKey={(c) => c.name}
                columns={[
                  {
                    header: "Category",
                    cell: (c) => (
                      <div className="flex gap-3 items-center">
                        <DragHandle
                          row={c}
                          rows={categories}
                          save={(categories) => save({ categories })}
                        />
                        <strong>{c.name}</strong>
                      </div>
                    ),
                  },
                  {
                    header: "Number of items",
                    cell: (c) =>
                      items.filter((i) => i.category === c.name).length,
                  },
                  {
                    header: "Number of available items",
                    cell: (c) =>
                      items.filter(
                        (i) => i.category === c.name && isAvailable(i, catalog)
                      ).length,
                  },
                  {
                    header: "Availability",
                    cell: (c) => (
                      <Availability
                        name={c.name}
                        checked={c.available}
                        toggle={() =>
                          save({
                            categories: categories.map((row) =>
                              row === c
                                ? { ...c, available: !c.available }
                                : row
                            ),
                          })
                        }
                      />
                    ),
                  },
                  {
                    header: "Action",
                    className: "text-right",
                    cell: (c) => (
                      <Actions
                        row={c}
                        rows={categories}
                        edit={() => setCategoryEdit(c.name)}
                        reorder={(categories) => save({ categories })}
                        remove={() => {
                          if (items.some((i) => i.category === c.name))
                            return alert(
                              "Move or delete the items in this category first."
                            );
                          if (confirm("Delete " + c.name + "?")) {
                            save({
                              categories: categories.filter((row) => row !== c),
                            });
                            if (category === c.name) setCategory("");
                          }
                        }}
                      />
                    ),
                  },
                ]}
              />
            </div>
          </section>
          <form
            onSubmit={submitCategory}
            className="h-fit rounded-xl border border-[#EAECF0] bg-white p-5"
          >
            <h2 className="text-base font-bold">Create new category</h2>
            <label className="mt-4 block text-xs font-semibold">
              Category Name
              <input
                className={field}
                name="name"
                maxLength={60}
                required
                placeholder="E.g. Swallow"
              />
            </label>
            <button className={primary + " mt-6 h-10 w-full text-xs"}>
              Create Category
            </button>
          </form>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs">{tabs}</div>
              <div className="flex flex-wrap rounded-lg border bg-white p-1 text-xs">
                {[
                  ["All", matches.length],
                  ["Available", available],
                  ["Out of stock", matches.length - available],
                ].map(([label, count]) => (
                  <button
                    key={label}
                    className={tab(filter === label)}
                    onClick={() => setFilter(String(label))}
                  >
                    {label} ({count})
                  </button>
                ))}
              </div>
              <div className="flex">
                <button
                  aria-label="List view"
                  className={tab(!grid)}
                  onClick={() => setGrid(false)}
                >
                  <List size={16} />
                </button>
                <button
                  aria-label="Grid view"
                  className={tab(grid)}
                  onClick={() => setGrid(true)}
                >
                  <Grid2X2 size={16} />
                </button>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 pt-2">
                <div className="flex gap-4 overflow-x-auto whitespace-nowrap">
                  {["", ...categories.map((c) => c.name)].map((name) => (
                    <button
                      className={`border-b-2 py-2 font-semibold ${
                        category === name
                          ? "border-blue-500 text-blue-600"
                          : "border-transparent"
                      }`}
                      key={name}
                      onClick={() => setCategory(name)}
                    >
                      {name || `All items (${items.length})`}
                    </button>
                  ))}
                </div>
                <div className="pb-2">{addCategory}</div>
              </div>
              <DataTable
                key={JSON.stringify([category, query, filter])}
                label="Menu items"
                pageSize={10}
                rows={visible}
                rowKey={(i) => i.id}
                columns={[
                  {
                    header: "Items",
                    cell: (i) => (
                      <div className="flex min-w-[155px] items-center gap-2">
                        <DragHandle
                          row={i}
                          rows={items}
                          save={(items) => save({ items })}
                        />
                        <img
                          className="h-10 w-10 rounded-lg object-cover"
                          alt=""
                          src={i.image}
                        />
                        <strong>{i.name}</strong>
                      </div>
                    ),
                  },
                  { header: "Category", cell: (i) => i.category },
                  {
                    header: "Price",
                    cell: (i) => <strong>{money(i.price)}</strong>,
                  },
                  { header: "Availability", cell: stock },
                  { header: "Action", className: "text-right", cell: actions },
                ]}
                renderCard={
                  grid
                    ? (i) => (
                        <article className="space-y-3 rounded-xl border p-3">
                          <img
                            className="h-28 w-full rounded-lg object-cover"
                            src={i.image}
                            alt=""
                          />
                          <strong className="block">{i.name}</strong>
                          <p>
                            {i.category} · {money(i.price)}
                          </p>
                          {stock(i)}
                          {actions(i)}
                        </article>
                      )
                    : undefined
                }
              />
            </div>
          </section>
          <div ref={editor}>
            <ItemForm
              key={editing?.id ?? revision}
              item={editing}
              categories={categories}
              initialCategory={category}
              cancel={() => setEditing(undefined)}
              submit={(item) => {
                save({
                  items: editing
                    ? items.map((i) => (i.id === item.id ? item : i))
                    : [item, ...items],
                });
                setEditing(undefined);
                setRevision(revision + 1);
                setCategory("");
                setFilter("All");
              }}
            />
          </div>
        </div>
      )}
      <Modal
        isOpen={categoryEdit !== null}
        onClose={() => setCategoryEdit(null)}
        className="bg-white"
      >
        <form onSubmit={submitCategory} className="space-y-4">
          <h2 className="text-lg font-bold">
            {categoryEdit ? "Edit category" : "Create new category"}
          </h2>
          <label className="block">
            Category name
            <input
              autoFocus
              name="name"
              className={field}
              required
              maxLength={60}
              defaultValue={categoryEdit ?? ""}
            />
          </label>
          <div className="flex justify-between">
            <button type="button" onClick={() => setCategoryEdit(null)}>
              Cancel
            </button>
            <button className={primary}>
              {categoryEdit ? "Save changes" : "Create category"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function ItemForm({
  item,
  categories,
  initialCategory,
  cancel,
  submit,
}: {
  item?: CatalogItem;
  categories: Catalog["categories"];
  initialCategory: string;
  cancel: () => void;
  submit: (item: CatalogItem) => void;
}) {
  const [image, setImage] = useState(item?.image || placeholder);
  const [busy, setBusy] = useState(false);
  async function upload(file: File) {
    if (
      !["image/jpeg", "image/png"].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    )
      return alert("Choose a PNG or JPEG up to 5 MB.");
    setBusy(true);
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 640 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas
        .getContext("2d")!
        .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      setImage(canvas.toDataURL("image/webp", 0.8));
    } catch {
      alert("Could not read the photo.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      className="space-y-4 rounded-xl border bg-white p-5 text-xs font-semibold"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const get = (field: string) => String(form.get(field) ?? "").trim();
        if (!get("name")) return alert("Enter an item name.");
        submit({
          ...item,
          id: item?.id ?? crypto.randomUUID?.() ?? "menu-" + Date.now(),
          name: get("name"),
          category: get("category"),
          description: get("description"),
          price: Number(get("price")),
          priceUnit: get("unit"),
          isPopular: form.has("popular"),
          available: form.has("available"),
          image,
        });
      }}
    >
      <h2 className="text-base font-bold">
        {item ? "Edit food item" : "Add food item"}
      </h2>
      <div className="rounded-xl border border-dashed bg-gray-50 p-4 text-center">
        {image === placeholder ? (
          <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#EFF8FF] text-[#0084FF]">
            <ImagePlus size={20} />
          </div>
        ) : (
          <img
            src={image}
            alt="Food preview"
            className="mx-auto h-20 w-24 rounded-lg object-cover"
          />
        )}
        <p className="mt-3 font-bold">Upload food photo</p>
        <p className="mt-1 text-[11px] text-[#667085]">
          PNG or JPEG, up to 5 MB
        </p>
        <label className="mt-3 inline-block cursor-pointer rounded-md bg-[#E11D74] px-4 py-1.5 text-white focus-within:ring">
          Choose file
          <input
            className="sr-only"
            type="file"
            accept="image/jpeg,image/png"
            disabled={busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void upload(file);
            }}
          />
        </label>
      </div>
      <label className="block">
        Item name
        <input
          required
          maxLength={100}
          className={field}
          name="name"
          defaultValue={item?.name}
          placeholder="E.g. Pounded Yam"
        />
      </label>
      <label className="block">
        Category
        <select
          required
          className={field}
          name="category"
          defaultValue={item?.category || initialCategory}
        >
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.name}>{c.name}</option>
          ))}
        </select>
      </label>
      <label className="block">
        Description
        <textarea
          className={field}
          name="description"
          defaultValue={item?.description}
        />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label>
          Price type
          <select
            name="unit"
            className={field}
            defaultValue={item?.priceUnit ?? ""}
          >
            <option value="">Qty</option>
            <option value="per portion">Portion</option>
            <option value="per plate">Plate</option>
          </select>
        </label>
        <label>
          Price (₦)
          <input
            required
            className={field}
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            defaultValue={item?.price}
          />
        </label>
      </div>
      <details>
        <summary className="cursor-pointer text-center">
          Additional options
        </summary>
        <label className="mt-3 block">
          <input
            type="checkbox"
            name="popular"
            defaultChecked={item?.isPopular}
          />{" "}
          Show in Popular
        </label>
        <label className="mt-3 block">
          <input
            type="checkbox"
            name="available"
            defaultChecked={item?.available ?? true}
          />{" "}
          In stock
        </label>
      </details>
      <button
        disabled={busy || !categories.length}
        className={primary + " h-11 w-full"}
      >
        {item ? "Save changes" : "Add to Menu"}
      </button>
      {item && (
        <button type="button" onClick={cancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
