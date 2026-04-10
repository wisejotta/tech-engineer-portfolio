"use client"

import { useEffect, useMemo, useState } from "react"

const sections = ["projects", "capabilities", "experiences", "education", "contactLinks"] as const
type Section = (typeof sections)[number]

export default function AdminPage() {
  const [token, setToken] = useState("")
  const [section, setSection] = useState<Section>("projects")
  const [items, setItems] = useState<Record<string, unknown>[]>([])
  const [draft, setDraft] = useState("[]")
  const [status, setStatus] = useState("")
  const [loading, setLoading] = useState(false)

  const updatedAt = useMemo(() => {
    const timestamps = items
      .map((item) => (typeof item.updatedAt === "string" ? item.updatedAt : null))
      .filter(Boolean) as string[]
    return timestamps.sort().at(-1) ?? "n/a"
  }, [items])

  useEffect(() => {
    if (!token) return
    setLoading(true)
    fetch(`/api/admin/${section}`, { headers: { "x-admin-token": token } })
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load section")
        return (await res.json()) as Record<string, unknown>[]
      })
      .then((data) => {
        setItems(data)
        setDraft(JSON.stringify(data, null, 2))
        setStatus("Loaded")
      })
      .catch((error: Error) => setStatus(error.message))
      .finally(() => setLoading(false))
  }, [section, token])

  const handleSave = async () => {
    try {
      const parsed = JSON.parse(draft) as Record<string, unknown>[]
      setItems(parsed) // optimistic UI update
      setStatus("Saving...")

      const res = await fetch(`/api/admin/${section}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-token": token,
        },
        body: JSON.stringify({ items: parsed }),
      })

      if (!res.ok) throw new Error("Save failed")
      const payload = (await res.json()) as { items: Record<string, unknown>[] }
      setItems(payload.items)
      setDraft(JSON.stringify(payload.items, null, 2))
      setStatus("Saved")
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Invalid JSON")
    }
  }

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Portfolio Admin</h1>

      <div className="grid md:grid-cols-3 gap-3">
        <input
          className="border rounded px-3 py-2 bg-transparent"
          placeholder="ADMIN_API_TOKEN"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <select
          className="border rounded px-3 py-2 bg-transparent"
          value={section}
          onChange={(e) => setSection(e.target.value as Section)}
        >
          {sections.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <button className="border rounded px-3 py-2" onClick={handleSave} disabled={loading || !token}>
          Save section
        </button>
      </div>

      <p className="text-sm text-muted-foreground">Status: {status} • Last updated: {updatedAt}</p>

      <textarea
        className="w-full min-h-[60vh] border rounded p-3 font-mono text-sm bg-transparent"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
    </main>
  )
}
