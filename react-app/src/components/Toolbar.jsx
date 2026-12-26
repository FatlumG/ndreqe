export default function Toolbar({ count, sort, setSort }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between my-4">
      <p className="text-sm font-medium text-gray-700">
        {count} mjeshtër u gjetën
      </p>

      <div className="flex items-center gap-2">
        <label htmlFor="sort" className="text-sm text-gray-600">
          Rendit:
        </label>
        <select
          id="sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm bg-white"
        >
          <option value="rating">Vlerësimi</option>
          <option value="price-low">Çmimi: më i ulëti</option>
          <option value="price-high">Çmimi: më i larti</option>
        </select>
      </div>
    </div>
  );
}