import { RotateCcw, SlidersHorizontal } from "lucide-react";

interface FilterOption {
  id: number;
  name: string;
}

interface CoverageOption {
  id: number;
  name: string;
}

interface FilterSidebarProps {
  categories: FilterOption[];
  insurers: FilterOption[];
  coverages: CoverageOption[];
  category: string;
  insurer: string;
  selectedCoverages: string[];
  age: string;
  onCategoryChange: (value: string) => void;
  onInsurerChange: (value: string) => void;
  onCoverageChange: (value: string) => void;
  onAgeChange: (value: string) => void;
  onReset: () => void;
}

export default function FilterSidebar(props: FilterSidebarProps) {
  const {
    categories,
    insurers,
    coverages,
    category,
    insurer,
    selectedCoverages,
    age,
    onCategoryChange,
    onInsurerChange,
    onCoverageChange,
    onAgeChange,
    onReset,
  } = props;

  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-slate-900">
          <SlidersHorizontal size={18} className="text-brand-600" />
          ตัวกรอง
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-brand-600"
        >
          <RotateCcw size={13} /> ล้างค่า
        </button>
      </div>

      <div className="space-y-5">
        {/* Category - Radio */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-700">
            ประเภทประกัน
          </label>

          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
              <input
                type="radio"
                name="category"
                value=""
                checked={category === ""}
                onChange={() => onCategoryChange("")}
                className="h-4 w-4 cursor-pointer accent-blue-600"
              />
              ทุกประเภท
            </label>

            {categories.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"
              >
                <input
                  type="radio"
                  name="category"
                  value={String(item.id)}
                  checked={category === String(item.id)}
                  onChange={() => onCategoryChange(String(item.id))}
                  className="h-4 w-4 cursor-pointer accent-blue-600"
                />

                <span
                  className={
                    category === String(item.id)
                      ? "font-medium text-blue-700"
                      : "text-slate-600"
                  }
                >
                  {item.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Insurer - Radio */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-700">
            บริษัทประกัน
          </label>

          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
              <input
                type="radio"
                name="insurer"
                value=""
                checked={insurer === ""}
                onChange={() => onInsurerChange("")}
                className="h-4 w-4 cursor-pointer accent-blue-600"
              />
              ทุกบริษัท
            </label>

            {insurers.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"
              >
                <input
                  type="radio"
                  name="insurer"
                  value={String(item.id)}
                  checked={insurer === String(item.id)}
                  onChange={() => onInsurerChange(String(item.id))}
                  className="h-4 w-4 cursor-pointer accent-blue-600"
                />

                <span
                  className={
                    insurer === String(item.id)
                      ? "font-medium text-blue-700"
                      : "text-slate-600"
                  }
                >
                  {item.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Coverage - Checkbox */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-700">
            ความคุ้มครอง
          </label>

          <div className="max-h-56 space-y-3 overflow-y-auto pr-1">
            {coverages.length ? (
              <div className="grid grid-cols-1 gap-2">
                {coverages.map((item) => (
                  <label
                    key={item.id}
                    className={`
                      flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5
                      transition-all duration-200
                      ${
                        selectedCoverages.includes(String(item.id))
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50"
                      }
                    `}
                  >
                    <input
                      type="checkbox"
                      value={item.id}
                      checked={selectedCoverages.includes(String(item.id))}
                      onChange={() => onCoverageChange(String(item.id))}
                      className="h-4 w-4 cursor-pointer rounded border-gray-300 text-blue-600 accent-blue-600 focus:ring-2 focus:ring-blue-500"
                    />

                    <span
                      className={`text-sm ${
                        selectedCoverages.includes(String(item.id))
                          ? "font-medium text-blue-700"
                          : "text-gray-700"
                      }`}
                    >
                      {item.name}
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">ไม่มีข้อมูลความคุ้มครอง</p>
            )}
          </div>

          <p className="mt-2 text-xs text-slate-400">
            เลือกได้หลายรายการ โดยจะแสดงแผนที่มีครบทุกข้อ
          </p>
        </div>

        {/* Age */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            อายุผู้เอาประกัน (ปี)
          </label>

          <input
            type="number"
            min="0"
            max="100"
            placeholder="เช่น 30"
            value={age}
            onChange={(e) => onAgeChange(e.target.value)}
            className="field"
          />

          <p className="mt-1.5 text-xs text-slate-400">
            ระบุอายุเพื่อค้นหาแผนที่สมัครได้
          </p>
        </div>
      </div>
    </aside>
  );
}
