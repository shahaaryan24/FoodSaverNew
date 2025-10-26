import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { FaKeyboard, FaMicrophone } from 'react-icons/fa'
import { useStore } from '@/store'

type VoicePreview = {
  id: string
  name: string
  quantity: string
  storage: 'Fridge' | 'Pantry' | 'Freezer'
  daysRemaining: number
}

const simulatedVoiceItems: VoicePreview[] = [
  { id: 'voice-1', name: 'Milk', quantity: '2 cartons', storage: 'Fridge', daysRemaining: 7 },
  { id: 'voice-2', name: 'Yogurt', quantity: '1 tub', storage: 'Fridge', daysRemaining: 5 }
]

export default function Add() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'voice' | 'manual'>(params.get('mode') === 'manual' ? 'manual' : 'voice')
  const [voiceItems, setVoiceItems] = useState<VoicePreview[]>(mode === 'voice' ? [] : simulatedVoiceItems)
  const [isRecording, setIsRecording] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const addItemWithLot = useStore(s => s.addItemWithLot)

  const [manualForm, setManualForm] = useState({
    name: '',
    quantity: 1,
    unit: 'pcs',
    storage: 'fridge',
    expiry: ''
  })

  function simulateVoiceCapture() {
    setError(null)
    if (isRecording) return
    setIsRecording(true)
    setTimeout(() => {
      setVoiceItems(simulatedVoiceItems)
      setIsRecording(false)
    }, 600)
  }

  function handleConfirm() {
    setError(null)
    const today = new Date()
    const todayISO = today.toISOString().slice(0, 10)
    if (mode === 'voice') {
      if (!voiceItems.length) {
        setError('Tap the microphone to capture items first.')
        return
      }
      voiceItems.forEach(item => {
        const newItemId = crypto.randomUUID()
        const [qtyValue, ...unitParts] = item.quantity.split(' ')
        const parsedQty = parseFloat(qtyValue)
        const quantity = Number.isFinite(parsedQty) ? parsedQty : 1
        const unit = unitParts.join(' ') || undefined
        const days = Math.max(0, item.daysRemaining)
        const expiry = new Date(today.getTime() + days * 86400000).toISOString().slice(0, 10)
        addItemWithLot(
          {
            id: newItemId,
            name: item.name,
            defaultLocation: item.storage.toLowerCase()
          },
          {
            id: crypto.randomUUID(),
            itemId: newItemId,
            quantity,
            unit,
            location: item.storage.toLowerCase(),
            buyDate: todayISO,
            expiryDate: expiry
          } as any
        )
      })
      navigate('/inventory')
      return
    }

    if (!manualForm.name.trim()) {
      setError('Add a name before confirming.')
      return
    }
    const expiryDate = manualForm.expiry || new Date(today.getTime() + 3 * 86400000).toISOString().slice(0, 10)
    const itemId = crypto.randomUUID()
    addItemWithLot(
      {
        id: itemId,
        name: manualForm.name.trim(),
        defaultLocation: manualForm.storage
      },
      {
        id: crypto.randomUUID(),
        itemId,
        quantity: Number(manualForm.quantity) || 1,
        unit: manualForm.unit,
        location: manualForm.storage,
        buyDate: todayISO,
        expiryDate
      } as any
    )
    navigate('/inventory')
  }

  const voiceActive = mode === 'voice'

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-3xl border bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-900">Add item</h1>
          <p className="text-sm text-slate-500">Choose voice or manual entry. This is UI-only; wire to real actions later.</p>
        </div>

        <div className="mt-6 inline-flex rounded-2xl bg-slate-100 p-1 text-sm">
          <button
            onClick={() => {
              setMode('voice')
              setVoiceItems([])
              setError(null)
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 font-medium transition ${
              voiceActive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <FaMicrophone className="h-4 w-4" /> Voice
          </button>
          <button
            onClick={() => {
              setMode('manual')
              setError(null)
            }}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 font-medium transition ${
              !voiceActive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <FaKeyboard className="h-4 w-4" /> Manual
          </button>
        </div>

        {error && <div className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</div>}

        {voiceActive ? (
          <div className="mt-6 space-y-6">
            <button
              onClick={simulateVoiceCapture}
              className={`flex w-full flex-col items-center justify-center gap-4 rounded-3xl border border-dashed px-6 py-8 text-center transition ${
                isRecording ? 'border-primary bg-primary/5' : 'border-slate-200 hover:border-primary/60'
              }`}
            >
              <div className={`flex h-20 w-20 items-center justify-center rounded-full ${isRecording ? 'bg-primary text-white' : 'bg-slate-100 text-primary'}`}>
                <FaMicrophone className="h-7 w-7" />
              </div>
              <div className="text-sm text-slate-600">
                {isRecording ? 'Listening… release to finish' : 'Tap to simulate recording'}
              </div>
            </button>

            <div className="rounded-2xl border bg-slate-50 p-4">
              <div className="text-sm font-semibold text-slate-700">Preview (parsed)</div>
              <div className="mt-4 space-y-3 text-sm">
                {voiceItems.length === 0 ? (
                  <p className="text-slate-500">Your transcript will appear here once captured.</p>
                ) : (
                  voiceItems.map(item => (
                    <div key={item.id} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm">
                      <div>
                        <div className="font-medium text-slate-900">{item.name}</div>
                        <div className="text-xs text-slate-500">{item.quantity} · {item.storage}</div>
                      </div>
                      <div className="text-xs font-semibold text-slate-600">{item.daysRemaining} days</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm">
                <span className="font-medium text-slate-600">Item name</span>
                <input
                  value={manualForm.name}
                  onChange={e => setManualForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Baby spinach"
                  className="w-full rounded-xl border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <label className="space-y-2 text-sm">
                <span className="font-medium text-slate-600">Quantity</span>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={0}
                    value={manualForm.quantity}
                    onChange={e => setManualForm(prev => ({ ...prev, quantity: Number(e.target.value) }))}
                    className="w-full rounded-xl border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <input
                    value={manualForm.unit}
                    onChange={e => setManualForm(prev => ({ ...prev, unit: e.target.value }))}
                    className="w-full rounded-xl border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="unit"
                  />
                </div>
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm">
                <span className="font-medium text-slate-600">Storage</span>
                <select
                  value={manualForm.storage}
                  onChange={e => setManualForm(prev => ({ ...prev, storage: e.target.value }))}
                  className="w-full rounded-xl border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="fridge">Fridge</option>
                  <option value="pantry">Pantry</option>
                  <option value="freezer">Freezer</option>
                </select>
              </label>
              <label className="space-y-2 text-sm">
                <span className="font-medium text-slate-600">Expiry date</span>
                <input
                  type="date"
                  value={manualForm.expiry}
                  onChange={e => setManualForm(prev => ({ ...prev, expiry: e.target.value }))}
                  className="w-full rounded-xl border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </label>
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-end gap-3">
          <button
            onClick={() => navigate(-1)}
            className="rounded-xl border px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}
