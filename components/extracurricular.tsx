"use client"

import { useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Search, ExternalLink, Download } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const CLUBS = [
  { name: "Programming club", link: "https://t.me/csuprogrammingclub" },
  { name: "CSU Sport club", link: "https://t.me/csusportclub" },
  { name: "Zakovat club", link: "https://t.me/+Uq4ycBZcaHYzMThi" },
  { name: "CSU Chess club", link: "https://t.me/+zT_SG0SjrxxiYWMy" },
  { name: "English Speaking Club", link: "Birinchi qabul yopilgan (2026-yil yanvar oyidan yangi guruh ochiladi)" },
  { name: "English Reading Club", link: "https://t.me/csureading_club" },
  { name: "English Beginners Club", link: "https://t.me/CSUenglish" },
  { name: "Startup club", link: "https://t.me/csustartup_club" },
  { name: "Movie club", link: "https://t.me/+WuxTWc3E78A2OTQy" },
  { name: "Volunteers club", link: "https://t.me/CU_volunteers" },
  { name: "Book hack club", link: "https://t.me/cyber_booklovers" },
  { name: "Math club", link: "https://t.me/+b6s9cwn4UpVmMDIy" },
  { name: "History/IT Hub club", link: "https://t.me/csuhistory_club" },
  { name: "Cybersport club", link: "https://t.me/+wFOBx1u1ROgxYWFi" },
  { name: "CSU Basketball club", link: "https://t.me/+GBPEDHkj8UpiN2Iy" },
]

export default function ExtracurricularPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredClubs = CLUBS.filter((club) =>
    club.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Jadval rasmini yuklab olish
  const downloadSchedule = () => {
    const link = document.createElement("a")
    link.href = "/images/CSU_Klublar_Jadvali.png" // public/images/clubs-schedule.jpg
    link.download = "CSU_Klublar_Jadvali.png"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-6">
      {/* Qidiruv */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Klublarni qidiring..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 text-sm"
        />
      </div>

      {/* Klublar ro'yxati */}
      <Accordion type="single" collapsible className="w-full">
        {filteredClubs.map((club, idx) => (
          <AccordionItem key={idx} value={`club-${idx}`}>
            <AccordionTrigger className="text-sm hover:no-underline text-right">
              <div className="flex items-center gap-2">
                <span>{club.name}</span>
                {club.link.startsWith("http") && <ExternalLink className="w-3 h-3" />}
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground text-right">
              {club.link.startsWith("http") ? (
                <a
                  href={club.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  Telegramga o'tish <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <p className="text-amber-600 font-medium">{club.link}</p>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Agar hech narsa topilmasa */}
      {filteredClubs.length === 0 && (
        <p className="text-center text-muted-foreground py-6">
          Qidiruv bo'yicha hech narsa topilmadi
        </p>
      )}

      {/* YUKLAB OLISH TUGMASI – ENG PASTDA */}
      <div className="mt-8 flex justify-center">
        <Button onClick={downloadSchedule} size="lg" className="w-full max-w-md">
          <Download className="w-5 h-5 mr-2" />
          Barcha klublar jadvalini yuklab olish
        </Button>
      </div>
    </div>
  )
}