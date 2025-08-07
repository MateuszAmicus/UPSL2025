'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Clock, Star, Users, BookOpen, Award, ChevronRight, Menu, Phone, Mail, MapPin, Send } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

export default function StudiaAIPage() {
  // 🎯 TUTAJ ZMIENIASZ WARTOŚCI - TO JEDYNE MIEJSCE DO EDYCJI!
  const availableSpots = '8'           // ← Zmień liczbę miejsc tutaj
  const promotionEndDate = '31.08.2025' // ← Zmień datę końca promocji tutaj
  const discountAmount = '4000'        // ← Zmień kwotę zniżki tutaj

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-4">
            <Image
              src="/placeholder.svg?height=40&width=120"
              alt="Warsztat AI"
              width={120}
              height={40}
              className="h-8 w-auto"
            />
            <div className="hidden md:block w-px h-8 bg-gray-300"></div>
            <Image
              src="/placeholder.svg?height=40&width=140"
              alt="Uniwersytet Pomorski w Słupsku"
              width={140}
              height={40}
              className="hidden md:block h-8 w-auto"
            />
          </div>
          
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">
              O NAS
            </Link>
            <Link href="#" className="text-sm font-medium text-blue-600 border-b-2 border-blue-600">
              STUDIA PODYPLOMOWE AI
            </Link>
            <Link href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">
              USŁUGI I NEWTECH
            </Link>
            <Link href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">
              OFERTA
            </Link>
            <Link href="#" className="text-sm font-medium hover:text-blue-600 transition-colors">
              KONTAKT
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button className="hidden md:inline-flex bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Zapisz się
            </Button>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="border-b bg-gray-50">
        <div className="container px-4 md:px-6 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="#" className="hover:text-blue-600 transition-colors">Strona główna</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-900 font-medium">Studia Podyplomowe AI na UPSL</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50"></div>
        <Image
          src="/placeholder.svg?height=800&width=1200"
          alt="AI Technology Background"
          fill
          className="object-cover opacity-10"
        />
        
        <div className="container relative px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Specjalna Promocja
                </span>
                <br />
                <span className="text-gray-900">dla Społeczności UPSL</span>
              </h1>
            </div>

            {/* Urgency Section */}
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
              <div className="space-y-6">
                <Badge variant="destructive" className="text-lg px-4 py-2 bg-red-500 hover:bg-red-600">
                  ⚡ Promocja kończy się wkrótce!
                </Badge>
                
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Nie daj się wyprzedzić! Zostało jeszcze tylko:
                </h2>
                
                <div className="flex justify-center">
                  <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl p-8 shadow-lg">
                    <div className="text-8xl md:text-9xl font-bold">{availableSpots}</div>
                  </div>
                </div>
                
                <h3 className="text-xl md:text-2xl font-semibold text-red-600">
                  miejsc w promocji dla społeczności UPŚL!
                </h3>
                
                <div className="space-y-4">
                  <div className="text-3xl md:text-4xl font-bold text-gray-900">
                    Oszczędź <span className="text-green-600">TERAZ {discountAmount} zł</span>
                  </div>
                  
                  <Button 
                    size="lg" 
                    className="text-xl px-8 py-4 h-auto bg-red-500 hover:bg-red-600 shadow-lg transform hover:scale-105 transition-all duration-200"
                    onClick={() => window.open('https://warsztat.ai/produkt/podyplomowe-studia-ai-promocja-50/', '_blank')}
                  >
                    Płacę teraz i oszczędzam {discountAmount} zł
                    <ChevronRight className="ml-2 h-6 w-6" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mt-6">
              <h4 className="font-semibold text-yellow-800 mb-2">Zasady promocji:</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Promocja dotyczy studentów, absolwentów i pracowników UPSL</li>
                <li>• Zniżka 50% przy wpłacie całej kwoty do {promotionEndDate}</li>
                <li>• Ograniczona liczba miejsc - tylko {availableSpots} pozostało!</li>
              </ul>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-blue-600" />
                <span>Elastyczne godziny</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span>Małe grupy</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4 text-blue-600" />
                <span>Certyfikat UPŚL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-gray-900">
                CO MÓWIĄ NASI STUDENCI PO PIERWSZYM SEMESTRZE
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-1">
              <Card className="border-0 shadow-xl bg-white">
                <CardContent className="p-8 md:p-12">
                  <div className="space-y-6">
                    <div className="flex justify-center items-center space-x-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    <blockquote className="text-lg md:text-xl text-gray-700 italic leading-relaxed text-center mb-6">
                      "Studia AI usystematyzowały moje podejście do automatyzacji procesów w performance marketingu"
                    </blockquote>
                    
                    <div className="border-t border-gray-200 pt-6">
                      <div>
                        <div className="mb-4">
                          <p className="font-semibold text-gray-900 text-lg">Maria van Odeneel</p>
                          <p className="text-gray-600">Media Operations Lead, agencja performance marketingu Precis, Sztokholm</p>
                        </div>
                        
                        <div className="text-gray-700 space-y-3">
                          <p className="text-sm leading-relaxed">
                            "Jako Media Operations Lead w agencji performance marketingu w Sztokholmie na co dzień wykorzystuję AI do optymalizacji procesów. Studia podyplomowe na Uniwersytecie Pomorskim okazały się strzałem w dziesiątkę."
                          </p>
                          
                          <p className="font-medium text-gray-900">Po pierwszym semestrze widzę konkretne rezultaty w codziennej pracy:</p>
                          
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span><strong>Solidne fundamenty</strong> - poznałam potencjał różnorodnych narzędzi AI i systematyczne podejście do optymalizacji</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span><strong>Nowa perspektywa</strong> - zrozumienie kluczowych modeli pozwoliło mi spojrzeć na nasze działania z szerszego punktu widzenia</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span><strong>Konkretne obszary automatyzacji</strong> - identyfikuję precyzyjnie, gdzie można poprawić efektywność kampanii performance</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span><strong>Natychmiastowe korzyści</strong> - wdrażam rozwiązania, które od razu przynoszą realne rezultaty w codziennych zadaniach</span>
                            </li>
                          </ul>
                          
                          <p className="text-sm italic text-gray-600 pt-2">
                            "Kluczowa wartość? Przejście od intuicyjnego używania AI do strategicznego, systematycznego podejścia w środowisku performance marketingu. To świetna inwestycja, która już teraz przynosi realne korzyści w mojej pracy międzynarodowej agencji! 🚀"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-xl bg-white mt-8">
                <CardContent className="p-8 md:p-12">
                  <div className="space-y-6">
                    <div className="flex justify-center items-center space-x-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    <blockquote className="text-lg md:text-xl text-gray-700 italic leading-relaxed text-center mb-6">
                      "Studia AI rewolucjonizują sposób komunikacji w instytucjach kultury."
                    </blockquote>
                    
                    <div className="border-t border-gray-200 pt-6">
                      <div>
                        <div className="mb-4">
                          <p className="font-semibold text-gray-900 text-lg">Zofia Dzieduszycka-Zdziech</p>
                          <p className="text-gray-600">Główny Specjalista ds. Marketingu, Muzeum Łazienki Królewskie</p>
                        </div>
                        
                        <div className="text-gray-700 space-y-3">
                          <p className="text-sm leading-relaxed">
                            "Jako specjalistka ds. komunikacji z 13-letnim doświadczeniem w instytucjach kultury, od lat prowadzę wielokanałową komunikację - od social mediów i kampanii promocyjnych po współpracę z mediami i tworzenie contentu."
                          </p>
                          
                          <p className="text-sm leading-relaxed">
                            "Studia podyplomowe z AI na Uniwersytecie Pomorskim w Słupsku to nie tylko wiedza - to realna zmiana, którą odczuwam na co dzień."
                          </p>
                          
                          <p className="font-medium text-gray-900">W trakcie 90 godzin zajęć online:</p>
                          
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span>poznałam narzędzia, które pozwalają mi tworzyć treści tekstowe i audiowizualne nawet <strong>3x szybciej</strong></span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span>nauczyłam się <strong>automatyzować odpowiedzi</strong> na zapytania i komentarze</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span>wdrożyłam AI do <strong>analizy danych z kampanii</strong> i tworzenia precyzyjnych strategii promocji wydarzeń</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span>zrozumiałam, jak <strong>personalizować komunikaty</strong> bez potrzeby angażowania dodatkowych osób</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span>a co najważniejsze - zyskałam <strong>nowe spojrzenie na strategię komunikacji</strong> całej instytucji</span>
                            </li>
                          </ul>
                          
                          <p className="text-sm leading-relaxed font-medium text-gray-900">
                            "Dla mnie - jako osoby z dużym doświadczeniem - największą wartością było to, że AI nie uczy mnie od zera, tylko pomaga działać mądrzej i szybciej."
                          </p>
                          
                          <p className="text-sm leading-relaxed">
                            "Nie muszę już wybierać: czy zrobić grafikę, napisać post, odpowiedzieć na komentarze, czy zająć się strategią. Dzięki AI jestem w stanie:"
                          </p>
                          
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">•</span>
                              <span><strong>przyspieszyć powtarzalne zadania</strong></span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">•</span>
                              <span><strong>tworzyć spójne materiały</strong> na kilka kanałów jednocześnie</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">•</span>
                              <span><strong>analizować dane i podejmować decyzje</strong> bez marnowania czasu na ręczne raporty</span>
                            </li>
                          </ul>
                          
                          <p className="text-sm leading-relaxed">
                            "To ogromne odciążenie przy złożonych zadaniach, z jakimi mierzymy się w instytucjach kultury. AI pozwala skupić się na tym, co naprawdę ważne: jakości, relacjach i wizji."
                          </p>
                          
                          <p className="text-sm italic text-gray-600 pt-2">
                            "Największa wartość? Profesjonalizacja i automatyzacja komunikacji - nie jako chwilowy trend, ale nowy standard działania. Szczególnie polecam osobom pracującym w kulturze, edukacji i samorządach - te studia dają nam czas, narzędzia i spokojną głowę."
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-xl bg-white mt-8">
                <CardContent className="p-8 md:p-12">
                  <div className="space-y-6">
                    <div className="flex justify-center items-center space-x-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    <blockquote className="text-lg md:text-xl text-gray-700 italic leading-relaxed text-center mb-6">
                      "Studia AI łączą humanistykę z praktyczną efektywnością badawczą"
                    </blockquote>
                    
                    <div className="border-t border-gray-200 pt-6">
                      <div>
                        <div className="mb-4">
                          <p className="font-semibold text-gray-900 text-lg">Dr Paweł Rzewuski</p>
                          <p className="text-gray-600">historyk, filozof</p>
                        </div>
                        
                        <div className="text-gray-700 space-y-3">
                          <p className="text-sm leading-relaxed">
                            "Jako historyk i filozof z doświadczeniem w zarządzaniu projektami kreacyjnymi w mediach, od lat prowadzę wielowątkowe badania naukowe - od analiz źródeł historycznych po filozofię polityki. Studia AI na Uniwersytecie Pomorskim usystematyzowały moje podejście do research'u i weryfikacji hipotez badawczych."
                          </p>
                          
                          <p className="font-medium text-gray-900">Po pierwszym semestrze AI stało się integralną częścią mojego workflow'u naukowego i wydawniczego:</p>
                          
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span><strong>Kwerenda źródłowa</strong> - AI przyspiesza identyfikację kluczowych materiałów archiwalnych i literatury przedmiotu</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span><strong>Analiza treści</strong> - systematyczna weryfikacja hipotez badawczych w projektach historycznych i filozoficznych</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span><strong>Proces wydawniczy</strong> - efektywniejsza praca redakcyjna nad publikacjami naukowymi i książkami</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-green-600 font-bold">✅</span>
                              <span><strong>Zarządzanie projektami medialnymi</strong> - te same metody sprawdzają się w kulturze, edukacji i produkcji telewizyjnej</span>
                            </li>
                          </ul>
                          
                          <p className="text-sm leading-relaxed font-medium text-gray-900">
                            "Kluczowa wartość? Uniwersalność metod AI w różnych dziedzinach humanistycznych. Narzędzia poznane na studiach równie dobrze służą w badaniach nad I Rzeczpospolitą, jak w analizie współczesnych procesów kulturowych czy zarządzaniu projektami kreatywnymi."
                          </p>
                          
                          <p className="text-sm italic text-gray-600 pt-2">
                            "Polecam szczególnie badaczom i pracownikom instytucji kultury - to praktyczne rozwiązania zamiast teoretycznych rozważań o przyszłości technologii."
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-blue-50">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Studia Podyplomowe AI na UPSL
            </h2>
            <p className="text-lg text-gray-600">
              Kompleksowe przygotowanie do przyszłości z AI. Praktyczne umiejętności w automatyzacji procesów biznesowych.
            </p>
            <Button variant="outline" onClick={() => window.open('https://warsztat.ai/studia-podyplomowe-ai/', '_blank')}>
              Zobacz pełny program studiów
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Masz pytania? Skontaktuj się z nami
              </h2>
              <p className="text-lg text-gray-600">
                Wypełnij formularz, a odpowiemy na wszystkie Twoje pytania dotyczące studiów AI.
              </p>
            </div>

            <Card className="shadow-xl">
              <CardContent className="p-8">
                <form className="space-y-6" action="mailto:kontakt@warsztat.ai" method="post" encType="text/plain">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-gray-700">
                        Imię i nazwisko *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Twoje imię i nazwisko"
                        required
                        className="w-full"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-gray-700">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="twoj@email.com"
                        required
                        className="w-full"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                      Telefon
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+48 123 456 789"
                      className="w-full"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-gray-700">
                      Temat *
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="Temat wiadomości"
                      required
                      className="w-full"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-gray-700">
                      Wiadomość *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Opisz swoje pytanie lub uwagi..."
                      required
                      rows={5}
                      className="w-full"
                    />
                  </div>
                  
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    <Send className="mr-2 h-4 w-4" />
                    Wyślij wiadomość
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8 text-white">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Nie przegap okazji! Zostało tylko {availableSpots} miejsc
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Wpłać do {promotionEndDate} i oszczędź {discountAmount} zł. Oferta dotyczy wyłącznie społeczności UPSL.
            </p>
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 h-auto shadow-lg"
              onClick={() => window.open('https://warsztat.ai/produkt/podyplomowe-studia-ai-promocja-50/', '_blank')}
            >
              Wpłacam teraz - oszczędzam 50%
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Logo and Slogan */}
            <div className="space-y-4">
              <Link href="https://warsztat.ai" className="inline-block">
                <Image
                  src="/placeholder.svg?height=60&width=200"
                  alt="Warsztat AI"
                  width={200}
                  height={60}
                  className="h-12 w-auto mx-auto filter brightness-0 invert"
                />
              </Link>
              <p className="text-gray-400 text-lg">
                Przygotowujemy specjalistów przyszłości w dziedzinie sztucznej inteligencji i automatyzacji.
              </p>
            </div>

            {/* Contact Information */}
            <div className="grid gap-8 md:grid-cols-2 text-left">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">AMICUS MEDIA Sp. z o.o.</h3>
                <div className="space-y-2 text-gray-400">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                    <span>ul. Lutocińska 6, 02-656 Warszawa</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 flex-shrink-0" />
                    <span>+48 566 566 117</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 flex-shrink-0" />
                    <span>kontakt@warsztat.ai</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Uniwersytet Pomorski w Słupsku</h3>
                <p className="text-gray-400 font-medium">Instytut Zarządzania</p>
                <div className="space-y-2 text-gray-400">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                    <span>Jana Kozietulskiego 6/7, 76-200 Słupsk</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 flex-shrink-0" />
                    <span>(59) 306 76 03</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 flex-shrink-0" />
                    <span>sekretariat.iz@upsl.edu.pl</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
              <p>© {new Date().getFullYear()} Warsztat.AI. Wszystkie prawa zastrzeżone.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
