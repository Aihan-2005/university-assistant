'use client'

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"

interface Props {
    isOpen: boolean
    onClose: () => void
    onAdd: (title: string) => void
}

export default function AddCustomFieldModal({ isOpen, onClose, onAdd }: Props) {

    const [mounted, setMounted] = useState(false)
    const [title, setTitle] = useState("")

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted || !isOpen) return null

    const handleAdd = () => {
        if (!title.trim()) return
        onAdd(title)
        setTitle("")
        onClose()
    }

    return createPortal(

        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[9999]" dir="rtl">

            <div
                className="bg-white flex flex-col"
                style={{
                    width: 400,
                    height: 300,
                    borderRadius: 25,
                    boxShadow: "0 0 11.2px rgba(0,0,0,0.1)"
                }}
            >

                {/* header */}

                <div
                    className="flex items-center justify-between border-b border-[#E0E0E2]"
                    style={{
                        height: 70,
                        padding: "10px 20px"
                    }}
                >

                    <div className="flex items-center gap-3">

                        <div
                            className="flex items-center justify-center border border-[#E0E0E2]"
                            style={{
                                width: 45,
                                height: 45,
                                borderRadius: 26
                            }}
                        >
                            +
                        </div>

                        <span
                            style={{
                                fontSize: 18,
                                color: "#000"
                            }}
                        >
                            افزودن فیلد جدید
                        </span>

                    </div>

                    <button onClick={onClose}>
                        ✕
                    </button>

                </div>


                {/* body */}

                <div
                    className="flex flex-col justify-center"
                    style={{
                        padding: "20px"
                    }}
                >

                    <label
                        style={{
                            fontSize: 14,
                            color: "#424750",
                            marginBottom: 10
                        }}
                    >
                        عنوان فیلد
                    </label>

                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="outline-none"
                        style={{
                            width: "100%",
                            height: 45,
                            borderRadius: 8,
                            border: "1px solid #E0E0E2",
                            paddingInline: 10
                        }}
                    />

                </div>


                {/* footer */}

                <div
                    className="flex items-center justify-end border-t border-[#E0E0E2]"
                    style={{
                        height: 70,
                        padding: "10px 20px"
                    }}
                >

                    <div className="flex gap-3">

                        <button
                            onClick={handleAdd}
                            style={{
                                width: 100,
                                height: 45,
                                borderRadius: 15,
                                background: "#0099CC",
                                color: "#fff"
                            }}
                        >
                            افزودن
                        </button>

                        <button
                            onClick={onClose}
                            style={{
                                width: 100,
                                height: 45,
                                borderRadius: 15,
                                border: "1px solid #E0E0E2"
                            }}
                        >
                            لغو
                        </button>

                    </div>

                </div>

            </div>

        </div>,

        document.body
    )
}
