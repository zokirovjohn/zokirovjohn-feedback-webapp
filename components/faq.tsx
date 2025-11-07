"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

// Siz yuborgan FAQs - to'liq o'zbek tilida
const staticFAQs = [
  {
    question: "Darslar qachon boshlanadi?",
    answer: "Darslar har kuni ertalab soat 09:00 da boshlanadi."
  },
  {
    question: "Bir para qancha davom etadi?",
    answer: "Har bir para 90 daqiqa davom etadi."
  },
  {
    question: "Tanaffus qancha?",
    answer: "Har bir para orasida 10 daqiqalik tanaffus beriladi."
  },
  {
    question: "Dam olish kunlari qaysi kunlar?",
    answer: "Shanba va Yakshanba kunlari dam olish kunlaridir."
  },
  {
    question: "Kontrakt to'lovi qachongacha to'lanadi?",
    answer: "Kontrakt to'lovining dastlabki 25% 30-oktyabrgacha to'lanishi kerak."
  },
  {
    question: "Shartnoma qanday tuziladi?",
    answer: "Kontrakt.edu.uz saytida ariza beriladi. Ariza tasdiqlangandan so'ng, shartnoma bo'limidan yuklab olinadi."
  },
  {
    question: "Qanday hujjatlar kerak?",
    answer: "• Pasport nusxasi\n• Attestat nusxasi\n• 3x4 rasm (6 dona)\n• Tibbiy ma'lumotnoma\n• Harbiy guvohnoma (erkaklar uchun, agar bo'lsa)"
  },
  {
    question: "Yotoqxona qayerda joylashgan?",
    answer: "Toshkent viloyati, Nurafshon shahrida joylashgan."
  },
  {
    question: "Yotoqxona oylik to'lovi qancha?",
    answer: "Oylik to'lov: 300,000 so'm."
  },
  {
    question: "Yotoqxonada qanday sharoitlar bor?",
    answer: "• 6-8 kishilik xonalar\n• Wi-Fi\n• Oshxona mavjud"
  },
  {
    question: "Qabul komissiyasiga qanday murojaat qilaman?",
    answer: "+998 55 888-55-55"
  },
  {
    question: "Buxgalteriya raqami nima?",
    answer: "+998 71 123-45-69"
  },
  {
    question: "Yotoqxona mas'uliga qanday bog'lanaman?",
    answer: "+998 94 567-84-23"
  }
]

export default function FAQPage() {
  const [faqs, setFaqs] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    setFaqs(staticFAQs)
  }, [])

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Savollarni qidiring..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 text-sm"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Tez-tez so'raladigan savollar</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredFAQs.length ? (
            <Accordion type="single" collapsible className="w-full">
              {filteredFAQs.map((faq: any, idx: number) => (
                <AccordionItem key={idx} value={`faq-${idx}`}>
                  <AccordionTrigger className="text-sm hover:no-underline text-right">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground whitespace-pre-line text-right">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-6">
              Qidiruv bo'yicha hech narsa topilmadi
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}