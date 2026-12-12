import { useState } from 'react'
import type { ShippingMark } from './Printing'

type ShippingMarkFormData = Omit<ShippingMark, 'id'>

interface CreateShippingMarkProps {
  editingItem: ShippingMark | null
  apiBase: string
  onClose: () => void
  onSaved: (message: string) => Promise<void>
  onError: (message: string) => void
}

const emptyForm: ShippingMarkFormData = {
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

const fields: Array<{
  key: keyof ShippingMarkFormData
  label: string
  type: 'number' | 'text'
  required?: boolean
  step?: string
}> = [
  { key: 'cartonNumber', label: 'Carton Number', type: 'number', required: true },
  { key: 'buyerCartonNumber', label: 'Buyer Carton Number', type: 'number', required: true },
  { key: 'stylePPJ', label: 'Style PPJ', type: 'text' },
  { key: 'brand', label: 'Brand', type: 'text' },
  { key: 'description', label: 'Description', type: 'text' },
  { key: 'colorName', label: 'Color Name', type: 'text' },
  { key: 'totalQuantity', label: 'Total Quantity', type: 'number', required: true },
  { key: 'cartonQuantity', label: 'Carton Quantity', type: 'number', required: true },
  { key: 'totalPieces', label: 'Total Pieces', type: 'number', required: true },
  { key: 'dimension', label: 'Dimension', type: 'text', required: true },
  { key: 'totalNetWeight', label: 'Total Net Weight', type: 'number', step: 'any', required: true },
  { key: 'totalGrossWeight', label: 'Total Gross Weight', type: 'number', step: 'any', required: true },
]

const inputClass =
  'w-full rounded border border-gray-300 px-3 py-2 text-[14px] focus:border-[#f44336] focus:outline-none'

function toFormData(item: ShippingMark | null): ShippingMarkFormData {
  if (!item) {
    return emptyForm
  }
  return {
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
  }
}

function CreateShippingMark({ editingItem, apiBase, onClose, onSaved, onError }: CreateShippingMarkProps) {
  const [formData, setFormData] = useState<ShippingMarkFormData>(() => toFormData(editingItem))

  const handleFieldChange = (key: keyof ShippingMarkFormData, type: 'number' | 'text', value: string) => {
    const nextValue = type === 'number' ? Math.max(0, Number(value) || 0) : value
    setFormData((prev) => ({
      ...prev,
      [key]: nextValue,
    }))
  }

  const handleNumberKeyDown = (type: 'number' | 'text', e: React.KeyboardEvent<HTMLInputElement>) => {
    if (type === 'number' && (e.key === '-' || e.key === 'e' || e.key === 'E')) {
      e.preventDefault()
    }
  }

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault()
    onError('')
    try {
      const isEdit = editingItem !== null
      const url = isEdit ? `${apiBase}/${editingItem.id}` : apiBase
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
      await onSaved(isEdit ? 'Shipping mark updated.' : 'Shipping mark created.')
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save shipping mark.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b pb-2">
          <h2 className="text-[20px] font-semibold">{editingItem === null ? 'Create Shipping Mark' : 'Edit Shipping Mark'}</h2>
          <button type="button" onClick={onClose} className="cursor-pointer text-[20px] text-gray-500 hover:text-black">×</button>
        </div>
        <form onSubmit={handleSaveForm} className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="mb-1 block text-[13px] font-medium">{field.label}</label>
              <input type={field.type} min={field.type === 'number' ? 0 : undefined} step={field.step} required={field.required} value={formData[field.key]} onKeyDown={(e) => handleNumberKeyDown(field.type, e)} onChange={(e) => handleFieldChange(field.key, field.type, e.target.value)} className={inputClass} />
            </div>
          ))}
          <div className="mt-2 flex justify-end gap-2 md:col-span-2">
            <button type="button" onClick={onClose} className="cursor-pointer rounded border border-gray-300 px-4 py-2 text-[14px]">Cancel</button>
            <button type="submit" className="cursor-pointer rounded bg-[#f44336] px-4 py-2 text-[14px] text-white">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateShippingMark
