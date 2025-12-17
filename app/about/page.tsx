import {  Award } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import Logo from "@/public/BuddhaIcon.jpg"
export default function AboutPage() {
  const credentials = [
    {
      title: "Ph.D. in Buddhist Philosophy",
      institution: "International Buddhist University",
      year: "2015",
    },
    {
      title: "Master of Arts in Buddhist Studies",
      institution: "Yangon Buddhist Institute",
      year: "2010",
    },
    {
      title: "Ordained Bhikkhu",
      monastery: "Shwedagon Monastery, Myanmar",
      year: "1998",
    },
  ]

  const accomplishments = [
    {
      title: "Rector of Buddhist Educational Institution",
      description: "Leading academic and spiritual development programs for hundreds of students",
    },
    {
      title: "International Speaker",
      description: "Regular guest lecturer at universities and Buddhist centers worldwide",
    },
    {
      title: "Author and Scholar",
      description: "Published numerous books and articles on Buddhist philosophy and practice",
    },
    {
      title: "Meditation Teacher",
      description: "Providing guidance to thousands of practitioners through teachings and retreats",
    },
    {
      title: "Community Leader",
      description: "Dedicated to interfaith dialogue and spiritual education in modern society",
    },
    {
      title: "Dharma Preserver",
      description: "Committed to preserving and promoting authentic Buddhist teachings",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="px-4 py-20 border-b border-border">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground">
            Rector Sayadaw Dr. Ashin Nanda Malabhiwansa
          </h1>
          <p className="text-2xl text-muted-foreground font-serif italic">Ph.D. in Buddhist Philosophy</p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A respected scholar, meditation master, and spiritual teacher dedicated to preserving and sharing authentic
            Buddhist teachings with the world
          </p>
        </div>
      </section>

      {/* Biography Section */}
      <section className="px-4 py-16 border-b border-border">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Main Biography */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-3xl font-serif font-bold text-foreground">Biography</h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
               ဒေါက်တာအရှင်နန္ဒမာလာဘိဝံသ သည် အပြည်ပြည်ဆိုင်ရာ ထေရဝါဒဗုဒ္ဓသာသနာပြု တက္ကသိုလ်၏ ဒုတိယမြောက် ပါမောက္ခချုပ်ဆရာတော်အဖြစ် တာဝန်ထမ်းဆောင်တော်မူခဲ့သည့် ဆရာတော်တစ်ပါး ဖြစ်သည်။ အပြည်ပြည်ဆိုင်ရာ အဘိဓမ္မာမဟာသိပ္ပံ၊ သီတဂူကမ္ဘာ့ဗုဒ္ဓတက္ကသိုလ် (စစ်ကိုင်း) တို့၏ ပါမောက္ခချုပ် ဆရာတော် ဖြစ်သည်။ စစ်ကိုင်းမြို့၊ မဟာသုဗောဓာရုံကျောင်းတိုက်၏ ပဓာနနာယကဆရာတော် လည်းဖြစ်သည်။ အရှင်မြတ်သည် ကျမ်းစာရေးသားခြင်း၊ စာပေပို့ချခြင်း၊ တရားဟောပြောခြင်း၊ တရားပြသခြင်း၊ ယဉ်ကျေးလိမ္မာ လူငယ်သင်တန်းများ ဖွင့်လှစ်ခြင်း စသည်တို့ကို ဆောင်ရွက်လျက်ရှိသည်။
              </p>

            </div>
          </div>

          {/* Contact Card */}
          <div className="space-y-4">
             <Image src={Logo} alt="Rector Sayadaw Dr. Ashin Nanda Malabhiwansa"/>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="px-4 py-16 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Credentials & Education</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {credentials.map((credential, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6 space-y-3">
                <div className="flex gap-3">
                  <Award className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div className="space-y-2 flex-1">
                    <h3 className="font-serif font-bold text-foreground">{credential.title}</h3>
                    <p className="text-sm text-muted-foreground">{credential.institution || credential.monastery}</p>
                    <p className="text-xs text-muted-foreground">{credential.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accomplishments Section */}
      <section className="px-4 py-16 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Accomplishments & Initiatives</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {accomplishments.map((item, index) => (
              <div key={index} className="space-y-3">
                <h3 className="font-serif font-bold text-lg text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 py-16 bg-card">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-serif font-bold text-muted-foreground">Explore His Teachings</h2>
          <p className="text-lg text-muted-foreground">
            Discover the wisdom and guidance shared through our growing collection of sermons and spiritual teachings
          </p>
          <Link
            href="/sermons"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            View All Sermons
          </Link>
        </div>
      </section>
    </main>
  )
}
