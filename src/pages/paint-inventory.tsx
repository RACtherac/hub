import { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../components/styles/paint-tracker.css";
import ShoppingList from "../components/PaintInventory/ShoppingList";
import { INVENTORY_KEY, loadInventory, loadMiniatures, paintUsage, type InventoryPaint as InventoryEntry, type PaintUse } from "../utils/paintInventory";
import { paintStorageError, subscribeToPaintRecords } from "../utils/paintTrackerStorage";

function saveInventory(items: InventoryEntry[]) {
  localStorage.setItem(INVENTORY_KEY, JSON.stringify(items));
}

export default function PaintInventory() {
  const navigate = useNavigate();
  const [items, setItems] = useState<InventoryEntry[]>(loadInventory);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [usedOnly, setUsedOnly] = useState(false);
  const colorRef = useRef<HTMLInputElement | null>(null);
  const brandRef = useRef<HTMLInputElement | null>(null);
  const [newCategory, setNewCategory] = useState<string>("base");
  const [miniatures, setMiniatures] = useState<Awaited<ReturnType<typeof loadMiniatures>>>([]);
  const [miniaturesError, setMiniaturesError] = useState("");
  const usage = useMemo(() => paintUsage(items, miniatures), [items, miniatures]);
  const [tab, setTab] = useState<"inventory" | "shopping">(() => (new URLSearchParams(window.location.search).get("tab") === "shopping" ? "shopping" : "inventory"));
  const lowCount = items.filter((it) => it.low).length;

  useEffect(() => {
    saveInventory(items);
  }, [items]);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      void loadMiniatures().then((next) => {
        if (active) {
          setMiniatures(next);
          setMiniaturesError("");
        }
      }).catch((error: unknown) => {
        if (active) setMiniaturesError(paintStorageError(error));
      });
    };
    refresh();
    const unsubscribe = subscribeToPaintRecords(refresh);
    window.addEventListener("storage", refresh);
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener("storage", refresh);
    };
  }, []);

  function addItem() {
    const color = colorRef.current?.value?.trim() || "";
    const brand = brandRef.current?.value?.trim() || "";
    if (!color) return;
    setItems((prev) => [{ id: crypto.randomUUID(), brand, color, category: newCategory || "" }, ...prev]);
    if (colorRef.current) colorRef.current.value = "";
    if (brandRef.current) brandRef.current.value = "";
  }

  function toggleLow(id: string) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, low: !i.low } : i)));
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function exportInventory() {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `paint-inventory-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importInventory(file: File) {
    const r = new FileReader();
    r.onload = (e) => {
      try {
        const incomingRaw: unknown = JSON.parse(e.target?.result as string);
        if (!Array.isArray(incomingRaw)) throw new Error("bad");
        const incoming = (incomingRaw as Partial<Record<"id" | "brand" | "color" | "category", string>>[]).map((it) => ({ id: it.id ?? crypto.randomUUID(), brand: it.brand ?? "", color: it.color ?? "", category: it.category ?? "" }));
        const existing = loadInventory();
        const existingSet = new Set(existing.map((i) => `${i.brand}::${i.color}`));
        const merged = [...existing];
        for (const it of incoming) {
          const key = `${it.brand}::${it.color}`;
          if (!existingSet.has(key)) { merged.push({ id: crypto.randomUUID(), brand: it.brand || "", color: it.color || "", category: it.category || "" }); existingSet.add(key); }
        }
        setItems(merged);
      } catch {
        alert("Invalid inventory file");
      }
    };
    r.readAsText(file);
  }

  return (
    <div className="pt-page">
      {miniaturesError && <div className="pt-storage-error" role="alert">{miniaturesError}</div>}
      <div className="pt-topbar">
        <button className="pt-topbar-back" onClick={() => navigate(-1)}>
          ← back
        </button>
        <span className="pt-topbar-title">Paint Inventory</span>
      </div>

      <div className="pt-gallery-view" style={{ padding: 20 }}>
        <header className="pt-hero">
          <h1 className="pt-title">Paint Inventory</h1>
          <p className="pt-subtitle">Manage your commonly used paint brands and colours.</p>
        </header>

        <div className="pt-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === "inventory"} className={tab === "inventory" ? "pt-tab active" : "pt-tab"} onClick={() => setTab("inventory")}>
            Inventory <small>{items.length}</small>
          </button>
          <button type="button" role="tab" aria-selected={tab === "shopping"} className={tab === "shopping" ? "pt-tab active" : "pt-tab"} onClick={() => setTab("shopping")}>
            Shopping list {lowCount > 0 && <small>{lowCount} low</small>}
          </button>
        </div>

        {tab === "shopping" && (
          <ShoppingList inventory={items} miniatures={miniatures} onChangeInventory={setItems} />
        )}

        {tab === "inventory" && (<>
        <div style={{ display: "flex", gap: 8, marginBottom: 12, alignItems: "center", flexWrap: "wrap" }}>
          <input ref={colorRef} placeholder="Color name (required)" className="pt-input" style={{ minWidth: 200 }} />
          <input ref={brandRef} placeholder="Brand (optional)" className="pt-input" style={{ minWidth: 160 }} />
          <select className="pt-input" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} style={{ width: 140 }}>
            <option value="base">Base</option>
            <option value="layer">Layer</option>
            <option value="technical">Technical</option>
            <option value="wash">Wash</option>
            <option value="contrast">Contrast</option>
          </select>
          <button className="pt-new-btn" onClick={addItem}>+ Add</button>
          <button className="pt-io-btn" onClick={exportInventory}>Export ↓</button>
          <input type="file" accept=".json" style={{ display: "none" }} id="inv-import" onChange={(e) => { const f = e.target.files?.[0]; if (f) importInventory(f); e.currentTarget.value = ""; }} />
          <label htmlFor="inv-import" className="pt-io-btn" style={{ cursor: "pointer" }}>Import ↑</label>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 12, alignItems: "center" }}>
          <input placeholder="Search paints…" className="pt-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ minWidth: 220 }} />
          <select className="pt-input" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} style={{ width: 160 }}>
            <option value="all">All types</option>
            <option value="base">Base</option>
            <option value="layer">Layer</option>
            <option value="technical">Technical</option>
            <option value="wash">Wash</option>
            <option value="contrast">Contrast</option>
          </select>
          <button type="button" className={usedOnly ? "pt-io-btn pt-pin-active" : "pt-io-btn"} aria-pressed={usedOnly} onClick={() => setUsedOnly((value) => !value)}>
            {usedOnly ? "Used paints only" : "Show all paints"}
          </button>
        </div>

        {items.length === 0 ? (
          <div className="pt-empty">
            <p className="pt-empty-title">No paints in inventory</p>
            <p className="pt-empty-sub">Add paints here and you can pick them in the Paint Tracker editor.</p>
          </div>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items
              .filter((it) => {
                const q = searchQuery.trim().toLowerCase();
                if (filterCategory !== "all" && (it.category || "").toLowerCase() !== filterCategory) return false;
                if (usedOnly && (usage.get(it.id)?.length ?? 0) === 0) return false;
                if (!q) return true;
                return (`${it.color} ${it.brand} ${it.category || ""}`).toLowerCase().includes(q);
              })
              .map((it) => (
              <li key={it.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0", borderBottom: "1px solid #eee" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14 }}><strong>{it.color}</strong>{it.brand ? ` — ${it.brand}` : ""}</div>
                  {it.category && <div style={{ fontSize: 12, color: "#666" }}>{it.category}</div>}
                  <UsedIn miniatures={usage.get(it.id) ?? []} onOpen={(id) => navigate(`/paint-tracker?mini=${encodeURIComponent(id)}`)} />
                </div>
                <button
                  type="button"
                  className={it.low ? "pt-io-btn pt-low-active" : "pt-io-btn"}
                  aria-pressed={!!it.low}
                  title="Running low: puts it on the shopping list"
                  onClick={() => toggleLow(it.id)}
                >
                  {it.low ? "running low" : "low?"}
                </button>
                <button className="pt-remove-collection-btn" onClick={() => removeItem(it.id)}>×</button>
              </li>
            ))}
          </ul>
        )}
        </>)}
      </div>
    </div>
  );
}

// Shows pinned miniatures by name; the rest are a count that can be expanded.
function UsedIn({ miniatures, onOpen }: { miniatures: PaintUse[]; onOpen: (id: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  if (miniatures.length === 0) return <div className="pt-used-in">Not used in any recipe yet</div>;

  const pinned = miniatures.filter((m) => m.pinned);
  const others = miniatures.length - pinned.length;
  const shown = expanded ? [...pinned, ...miniatures.filter((m) => !m.pinned)] : pinned;

  return (
    <div className="pt-used-in">
      Used in{" "}
      {shown.map((m, i) => (
        <span key={m.id}>
          {i > 0 && ", "}
          <button type="button" className="pt-used-in-link" onClick={() => onOpen(m.id)}>
            {m.pinned && "★ "}{m.name}
          </button>
        </span>
      ))}
      {others > 0 && (
        <>
          {shown.length > 0 && " "}
          <button type="button" className="pt-used-in-more" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
            {expanded
              ? "show less"
              : pinned.length > 0
                ? `+${others} more`
                : `${others} miniature${others === 1 ? "" : "s"}`}
          </button>
        </>
      )}
    </div>
  );
}
