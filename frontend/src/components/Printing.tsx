import { useCallback, useEffect, useRef, useState } from 'react'

interface ShippingMark {
  id: number
  cartonNumber: number
  buyerCartonNumber: number
  stylePPJ: string
  brand: string
  description: string
  fab: string
  colorName: string
  totalQuantity: number
  cartonQuantity: number
  totalPieces: number
  totalNetWeight: number
  totalGrossWeight: number
  dimension: string
}

interface PagedShippingMarksResponse {
  items: ShippingMark[]
  pageIndex: number
  totalPages: number
  totalCount: number
  pageSize: number
  hasPreviousPage: boolean
  hasNextPage: boolean
  sortField: string
  sortDirection: string
}

interface ShippingMarkDetailsResponse {
  shippingMark: ShippingMark
  names: string[]
  values: number[]
}

const emptyForm: Omit<ShippingMark, 'id'> = {
  cartonNumber: 0,
  buyerCartonNumber: 0,
  stylePPJ: '',
  brand: '',
  description: '',
  fab: '',
  colorName: '',
  totalQuantity: 0,
  cartonQuantity: 0,
  totalPieces: 0,
  totalNetWeight: 0,
  totalGrossWeight: 0,
  dimension: '',
}

const API_ORIGIN = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '')
const API_BASE = `${API_ORIGIN}/api/ShippingMarks`

const cardClass = 'mb-4 rounded border border-gray-200 bg-white shadow-md'
const toggleBtnClass =
  'cursor-pointer rounded border border-[#f44336] bg-transparent px-4 py-2 text-[14px] font-medium text-[#f44336] transition-colors hover:bg-[#f44336] hover:text-white'
const thClass = 'border-b border-gray-200 px-3 py-3 text-left text-[13px] font-semibold whitespace-nowrap text-gray-700'
const tdClass = 'border-b border-gray-200 px-3 py-3 text-[14px] whitespace-nowrap text-gray-700'
const inputClass = 'w-full rounded border border-gray-300 px-3 py-2 text-[14px] focus:border-[#f44336] focus:outline-none'

function Printing() {
  const [items, setItems] = useState<ShippingMark[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalCount, setTotalCount] = useState(0)
  const [hasPreviousPage, setHasPreviousPage] = useState(false)
  const [hasNextPage, setHasNextPage] = useState(false)
  const [sortField, setSortField] = useState('Style PPJ')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [searchInput, setSearchInput] = useState('')
  const [appliedSearch, setAppliedSearch] = useState('')
  const [loading, setLoading] = useState(false)

  const [printOpen, setPrintOpen] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const [detailsModal, setDetailsModal] = useState<ShippingMarkDetailsResponse | null>(null)
  const [formModalOpen, setFormModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<ShippingMark | null>(null)
  const [formData, setFormData] = useState<Omit<ShippingMark, 'id'>>(emptyForm)

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const buildQueryParams = useCallback(() => {
    const params = new URLSearchParams({
      page: String(page),
      pageSize: '5',
      sortDirection,
      sortField,
    })
    if (appliedSearch.trim()) {
      params.set('searchString', appliedSearch.trim())
    }
    return params.toString()
  }, [page, sortDirection, sortField, appliedSearch])

  const applyPagedResponse = (data: PagedShippingMarksResponse) => {
    setItems(data.items)
    setTotalPages(data.totalPages)
    setTotalCount(data.totalCount)
    setHasPreviousPage(data.hasPreviousPage)
    setHasNextPage(data.hasNextPage)
  }

  const fetchShippingMarks = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}?${buildQueryParams()}`)
      if (!res.ok) {
        throw new Error(`Failed to load shipping marks (${res.status})`)
      }
      const data: PagedShippingMarksResponse = await res.json()
      applyPagedResponse(data)
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to fetch shipping marks.')
    } finally {
      setLoading(false)
    }
  }, [buildQueryParams])

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE}?${buildQueryParams()}`)
        if (!res.ok) {
          throw new Error(`Failed to load shipping marks (${res.status})`)
        }
        const data: PagedShippingMarksResponse = await res.json()
        if (!cancelled) {
          applyPagedResponse(data)
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(err instanceof Error ? err.message : 'Unable to fetch shipping marks.')
        }
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [buildQueryParams])

  const handleSort = (field: string) => {
    setPage(1)
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    setPage(1)
    setAppliedSearch(searchInput)
  }

  const handleClearFilter = () => {
    setSearchInput('')
    setAppliedSearch('')
    setPage(1)
  }

  const handleDownloadLabels = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')
    try {
      const res = await fetch(`${API_BASE}/DownloadLabels`, { method: 'POST' })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        throw new Error(body?.message ?? `Download failed (${res.status})`)
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = 'listToPrint.xlsx'
      anchor.click()
      URL.revokeObjectURL(url)
      setSuccessMessage('Downloaded listToPrint.xlsx.')
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to download labels.')
    }
  }

  const handleUploadExcel = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')
    const file = fileInputRef.current?.files?.[0]
    if (!file) {
      setErrorMessage('Please select an Excel file to upload.')
      return
    }
    const payload = new FormData()
    payload.append('theExcel', file)
    try {
      const res = await fetch(`${API_BASE}/InsertFromExcel`, {
        method: 'POST',
        body: payload,
      })
      const body = await res.json().catch(() => null)
      if (!res.ok) {
        throw new Error(body?.message ?? `Upload failed (${res.status})`)
      }
      setSuccessMessage(body?.message ?? 'Data successfully uploaded!')
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      setPage(1)
      await fetchShippingMarks()
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to upload Excel file.')
    }
  }

  const handleDeleteAll = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!window.confirm('This action will delete all records. Are you willing to proceed?')) {
      return
    }
    setErrorMessage('')
    setSuccessMessage('')
    try {
      const res = await fetch(`${API_BASE}/DeleteAll`, { method: 'DELETE' })
      const body = await res.json().catch(() => null)
      if (!res.ok) {
        throw new Error(body?.message ?? `Delete all failed (${res.status})`)
      }
      setSuccessMessage(body?.message ?? 'All records deleted!')
      setPage(1)
      await fetchShippingMarks()
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete all records.')
    }
  }

  const handleDeleteOne = async (id: number) => {
    if (!window.confirm('Delete this shipping mark record?')) {
      return
    }
    setErrorMessage('')
    setSuccessMessage('')
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' })
      if (!res.ok) {
        throw new Error(`Delete failed (${res.status})`)
      }
      setSuccessMessage('Record deleted.')
      await fetchShippingMarks()
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete record.')
    }
  }

  const handleOpenDetails = async (id: number) => {
    setErrorMessage('')
    try {
      const res = await fetch(`${API_BASE}/${id}/details`)
      if (!res.ok) {
        throw new Error(`Failed to load details (${res.status})`)
      }
      const data: ShippingMarkDetailsResponse = await res.json()
      setDetailsModal(data)
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to load details.')
    }
  }

  const handleOpenCreate = () => {
    setEditingItem(null)
    setFormData(emptyForm)
    setFormModalOpen(true)
  }

  const handleOpenEdit = (item: ShippingMark) => {
    setEditingItem(item)
    setFormData({
      cartonNumber: item.cartonNumber,
      buyerCartonNumber: item.buyerCartonNumber,
      stylePPJ: item.stylePPJ,
      brand: item.brand,
      description: item.description,
      fab: item.fab,
      colorName: item.colorName,
      totalQuantity: item.totalQuantity,
      cartonQuantity: item.cartonQuantity,
      totalPieces: item.totalPieces,
      totalNetWeight: item.totalNetWeight,
      totalGrossWeight: item.totalGrossWeight,
      dimension: item.dimension,
    })
    setFormModalOpen(true)
  }

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')
    try {
      const isEdit = editingItem !== null
      const url = isEdit ? `${API_BASE}/${editingItem.id}` : API_BASE
      const method = isEdit ? 'PUT' : 'POST'
      const bodyPayload = isEdit ? { ...editingItem, ...formData } : formData
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload),
      })
      if (!res.ok) {
        throw new Error(`Save failed (${res.status})`)
      }
      setFormModalOpen(false)
      setSuccessMessage(isEdit ? 'Shipping mark updated.' : 'Shipping mark created.')
      await fetchShippingMarks()
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save shipping mark.')
    }
  }

  return (
    <div className="mx-auto w-[85%] py-10">
      <main role="main" className="pb-3">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[36px] font-semibold text-gray-900">Shipping Marks</h1>
          <button type="button" onClick={handleOpenCreate} className="cursor-pointer rounded bg-[#f44336] px-4 py-2 text-[14px] font-medium text-white transition-opacity hover:opacity-90">Create New</button>
        </div>

        {errorMessage && <p className="mb-2 text-[14px] text-red-600">{errorMessage}</p>}
        {successMessage && <p className="mb-2 text-[14px] text-green-600">{successMessage}</p>}

        <div>
          <div className="my-3">
            <button type="button" onClick={() => setPrintOpen((prev) => !prev)} aria-expanded={printOpen} className={toggleBtnClass}>Print Shipping Mark</button>
            {printOpen && (
              <div className="my-3 grid gap-4 md:grid-cols-2">
                <div className={cardClass}>
                  <div className="border-b border-gray-200 bg-gray-50 px-4 py-2 text-[13px] font-semibold text-gray-600">Export</div>
                  <div className="p-4">
                    <form onSubmit={handleDownloadLabels}>
                      <h5 className="mb-2 text-[18px] font-semibold">Get Shipping Marks</h5>
                      <p className="mb-3 text-[14px] text-gray-600">Download the entire page into a customized excel spreadsheet.</p>
                      <button type="submit" className="cursor-pointer rounded bg-blue-600 px-4 py-2 text-[14px] text-white hover:bg-blue-700">Download</button>
                    </form>
                  </div>
                </div>
                <div className={cardClass}>
                  <div className="border-b border-gray-200 bg-gray-50 px-4 py-2 text-[13px] font-semibold text-gray-600">Import</div>
                  <div className="p-4">
                    <form onSubmit={handleUploadExcel}>
                      <h5 className="mb-2 text-[18px] font-semibold">Upload Excel File:</h5>
                      <p className="mb-3">
                        <input ref={fileInputRef} type="file" name="theExcel" accept=".xlsx,.csv" className="block w-full text-[14px] text-gray-700" />
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <button type="submit" className="cursor-pointer rounded bg-green-600 px-4 py-2 text-[14px] text-white hover:bg-green-700">Upload Data ↑</button>
                        <a href={`${import.meta.env.BASE_URL}example_excel/upload_template.xlsx`} className="text-[14px] text-blue-600 underline">View Upload Template</a>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleFilterSubmit}>
            <div className="my-3">
              <button type="button" onClick={() => setFilterOpen((prev) => !prev)} aria-expanded={filterOpen} className={toggleBtnClass}>Filter/Search</button>
              {filterOpen && (
                <div className="my-3 rounded border border-gray-200 bg-gray-50 p-4">
                  <div className="flex flex-col gap-4 md:flex-row md:items-end">
                    <div className="flex-1">
                      <label className="mb-1 block text-[14px] font-medium text-gray-700">Search Brand:</label>
                      <input type="text" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder="Search Brand or Style PPJ..." className={inputClass} />
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="cursor-pointer rounded border border-blue-600 px-4 py-2 text-[14px] text-blue-600 hover:bg-blue-600 hover:text-white">Filter</button>
                      <button type="button" onClick={handleClearFilter} className="cursor-pointer rounded border border-gray-800 px-4 py-2 text-[14px] text-gray-800 hover:bg-gray-800 hover:text-white">Clear</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </form>

          {loading && <p className="my-4 text-[14px] text-gray-500">Loading shipping marks...</p>}

          <div className="block lg:hidden">
            {items.map((item) => (
              <div key={item.id} className="my-3 rounded border border-gray-200 bg-white shadow-sm">
                <h5 className="border-b border-gray-200 bg-gray-50 px-4 py-2 font-semibold">{item.brand}</h5>
                <div className="p-4">
                  <p className="mb-3 text-[14px] leading-6 text-gray-700">
                    <strong>Carton Number:</strong> {item.cartonNumber}
                    <br />
                    <strong>Buyer Carton Number:</strong> {item.buyerCartonNumber}
                    <br />
                    <strong>Description:</strong> {item.description}
                  </p>
                  <div className="flex gap-2 border-t border-gray-200 pt-2 text-[14px]">
                    <button type="button" onClick={() => handleOpenEdit(item)} className="cursor-pointer text-blue-600 hover:underline">Edit</button>
                    <span>|</span>
                    <button type="button" onClick={() => void handleOpenDetails(item.id)} className="cursor-pointer text-blue-600 hover:underline">Details</button>
                    <span>|</span>
                    <button type="button" onClick={() => void handleDeleteOne(item.id)} className="cursor-pointer text-red-600 hover:underline">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto lg:block">
            <table className="my-4 w-full border-collapse text-left">
              <thead>
                <tr className="bg-gray-100">
                  <th className={thClass}>Carton Number</th>
                  <th className={thClass}>Buyer Carton Number</th>
                  <th className={thClass}>
                    <button type="button" onClick={() => handleSort('Style PPJ')} className="cursor-pointer font-semibold text-blue-700 hover:underline">Style PPJ {sortField === 'Style PPJ' ? (sortDirection === 'asc' ? '▲' : '▼') : ''}</button>
                  </th>
                  <th className={thClass}>
                    <button type="button" onClick={() => handleSort('Brand')} className="cursor-pointer font-semibold text-blue-700 hover:underline">Brand {sortField === 'Brand' ? (sortDirection === 'asc' ? '▲' : '▼') : ''}</button>
                  </th>
                  <th className={thClass}>Description</th>
                  <th className={thClass}>Color Name</th>
                  <th className={thClass}></th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="border-b border-gray-200 px-3 py-6 text-center text-[14px] text-gray-500">No shipping marks found.</td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.id} className="even:bg-gray-50 hover:bg-gray-100">
                      <td className={tdClass}>{item.cartonNumber}</td>
                      <td className={tdClass}>{item.buyerCartonNumber}</td>
                      <td className={tdClass}>{item.stylePPJ}</td>
                      <td className={tdClass}>{item.brand}</td>
                      <td className={tdClass}>{item.description}</td>
                      <td className={tdClass}>{item.colorName}</td>
                      <td className={tdClass}>
                        <span className="flex gap-2">
                          <button type="button" onClick={() => handleOpenEdit(item)} className="cursor-pointer text-blue-600 hover:underline">Edit</button>
                          <span>|</span>
                          <button type="button" onClick={() => void handleOpenDetails(item.id)} className="cursor-pointer text-blue-600 hover:underline">Details</button>
                          <span>|</span>
                          <button type="button" onClick={() => void handleDeleteOne(item.id)} className="cursor-pointer text-red-600 hover:underline">Delete</button>
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="my-4 flex flex-wrap items-center justify-between gap-3 text-[14px]">
            <span className="text-gray-600">Page {totalPages === 0 ? 0 : page} of {totalPages} ({totalCount} records)</span>
            <div className="flex gap-2">
              <button type="button" disabled={!hasPreviousPage} onClick={() => setPage((p) => Math.max(1, p - 1))} className="cursor-pointer rounded border border-gray-300 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50">Previous</button>
              <button type="button" disabled={!hasNextPage} onClick={() => setPage((p) => p + 1)} className="cursor-pointer rounded border border-gray-300 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50">Next</button>
            </div>
          </div>

          <form onSubmit={handleDeleteAll}>
            <div className="hidden lg:block">
              <button type="submit" className="cursor-pointer rounded bg-red-600 px-4 py-2 text-[14px] text-white hover:bg-red-700">Delete All</button>
            </div>
          </form>

          <div className="block lg:hidden">
            <div className={cardClass}>
              <div className="border-b border-gray-200 bg-gray-50 px-4 py-2"></div>
              <div className="p-4">
                <form onSubmit={handleDeleteAll}>
                  <h5 className="mb-2 text-[18px] font-semibold">Mass Delete</h5>
                  <p className="mb-3 text-[14px] text-gray-600">Remove all records of the current page.</p>
                  <button type="submit" className="cursor-pointer rounded bg-red-600 px-4 py-2 text-[14px] text-white hover:bg-red-700">
                    <i className="fa fa-trash-o mr-2"></i>
                    <span>Delete All</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      {detailsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b pb-2">
              <h2 className="text-[20px] font-semibold">Shipping Mark Details</h2>
              <button type="button" onClick={() => setDetailsModal(null)} className="cursor-pointer text-[20px] text-gray-500 hover:text-black">×</button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[14px]">
              <p><strong>Carton #:</strong> {detailsModal.shippingMark.cartonNumber}</p>
              <p><strong>Buyer Carton #:</strong> {detailsModal.shippingMark.buyerCartonNumber}</p>
              <p><strong>Style PPJ:</strong> {detailsModal.shippingMark.stylePPJ}</p>
              <p><strong>Brand:</strong> {detailsModal.shippingMark.brand}</p>
              <p><strong>Color:</strong> {detailsModal.shippingMark.colorName}</p>
              <p><strong>Fab:</strong> {detailsModal.shippingMark.fab}</p>
              <p><strong>Total Qty:</strong> {detailsModal.shippingMark.totalQuantity}</p>
              <p><strong>Dimension:</strong> {detailsModal.shippingMark.dimension}</p>
            </div>
            {detailsModal.names.length > 0 && (
              <div className="mt-4">
                <h3 className="mb-2 text-[15px] font-semibold">Size Breakdown</h3>
                <div className="flex flex-wrap gap-2">
                  {detailsModal.names.map((name, idx) => (
                    <span key={name} className="rounded border border-gray-200 bg-gray-50 px-3 py-1 text-[13px]">{name}: <strong>{detailsModal.values[idx]}</strong></span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {formModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b pb-2">
              <h2 className="text-[20px] font-semibold">{editingItem === null ? 'Create Shipping Mark' : 'Edit Shipping Mark'}</h2>
              <button type="button" onClick={() => setFormModalOpen(false)} className="cursor-pointer text-[20px] text-gray-500 hover:text-black">×</button>
            </div>
            <form onSubmit={handleSaveForm} className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-[13px] font-medium">Carton Number</label>
                <input type="number" required value={formData.cartonNumber} onChange={(e) => setFormData({ ...formData, cartonNumber: Number(e.target.value) })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Buyer Carton Number</label>
                <input type="number" required value={formData.buyerCartonNumber} onChange={(e) => setFormData({ ...formData, buyerCartonNumber: Number(e.target.value) })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Style PPJ</label>
                <input type="text" value={formData.stylePPJ} onChange={(e) => setFormData({ ...formData, stylePPJ: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Brand</label>
                <input type="text" value={formData.brand} onChange={(e) => setFormData({ ...formData, brand: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Description</label>
                <input type="text" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Color Name</label>
                <input type="text" value={formData.colorName} onChange={(e) => setFormData({ ...formData, colorName: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Total Quantity</label>
                <input type="number" required value={formData.totalQuantity} onChange={(e) => setFormData({ ...formData, totalQuantity: Number(e.target.value) })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Carton Quantity</label>
                <input type="number" required value={formData.cartonQuantity} onChange={(e) => setFormData({ ...formData, cartonQuantity: Number(e.target.value) })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Total Pieces</label>
                <input type="number" required value={formData.totalPieces} onChange={(e) => setFormData({ ...formData, totalPieces: Number(e.target.value) })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Dimension</label>
                <input type="text" required value={formData.dimension} onChange={(e) => setFormData({ ...formData, dimension: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Total Net Weight</label>
                <input type="number" step="any" required value={formData.totalNetWeight} onChange={(e) => setFormData({ ...formData, totalNetWeight: Number(e.target.value) })} className={inputClass} />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium">Total Gross Weight</label>
                <input type="number" step="any" required value={formData.totalGrossWeight} onChange={(e) => setFormData({ ...formData, totalGrossWeight: Number(e.target.value) })} className={inputClass} />
              </div>
              <div className="mt-2 flex justify-end gap-2 md:col-span-2">
                <button type="button" onClick={() => setFormModalOpen(false)} className="cursor-pointer rounded border border-gray-300 px-4 py-2 text-[14px]">Cancel</button>
                <button type="submit" className="cursor-pointer rounded bg-[#f44336] px-4 py-2 text-[14px] text-white">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Printing
