import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import TeamTiltPortraits from "@/components/sections/team/TeamTiltPortraits";
import MetricsStickerBand from "@/components/sections/metrics/MetricsStickerBand";
import ProductBestsellerTrack from "@/components/sections/product/ProductBestsellerTrack";
import PricingWorkshopTickets from "@/components/sections/pricing/PricingWorkshopTickets";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://img.b2bpic.net/free-photo/delicious-organic-coffee-still-life_23-2151762447.jpg",
          "https://img.b2bpic.net/free-photo/coffee-business-concept-handsome-bearded-man-apron-making-coffee-while-standing-cafe_1258-103897.jpg",
          "https://img.b2bpic.net/free-photo/coffee-cup-marble-table_23-2151986809.jpg",
          "https://img.b2bpic.net/free-photo/delicious-breakfast-with-coffee-orange-juice-waffles-croissants-jam-nut-paste-light-top-view_114579-4947.jpg",
          "https://img.b2bpic.net/free-photo/ice-coffee_1339-3416.jpg"
        ]}
        label="/Brewing artisan espresso"
        caption="/Fresh daily pastries in Ranya"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Cafe Costath"
          description="Small-batch artisan coffee and fresh daily bakes in Ranya, open daily until 11:30 PM."
          imageSrc="https://img.b2bpic.net/free-photo/dining-table-background-zoom-calls_23-2149684456.jpg"
          imageAlt="cozy wooden cafe interior with table setting"
          leftLabel="/Artisan Cafe Ranya"
          rightLabel="/Scroll down"
          marquee={[
            "Fresh Espresso",
            "Daily Pastries",
            "Open Till 11:30 PM"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="team-tilt-portraits" data-webild-section="TeamTiltPortraits" data-webild-section-id="TeamTiltPortraits-1" data-section="team-tilt-portraits">
        <TeamTiltPortraits
          label="Meet Our Team"
          title="The artisans behind every fresh pour"
          items={[
            {
              name: "Daniel Walsh",
              role: "Head Barista",
              imageSrc: "https://img.b2bpic.net/free-photo/lifestyle-people-emotions-leisure-concept-dreamy-handsome-blond-guy-order-coffee-from-office-cafe-lunch-looking-left-thoughtful-as-drinking-from-takeaway-paper-cup-yellow-background_1258-59788.jpg"
            },
            {
              name: "Natalie Murphy",
              role: "Pastry Chef",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-stylish-casual-young-asian-man-wear-leather-jacket-spending-time-cafe-speaking-mobile-phone_627829-1263.jpg"
            },
            {
              name: "Nathan Ramirez",
              role: "Coffee Roaster",
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-trendy-barista-glasses-has-coffee-break-his-own-coffeeshop-enjoying-coffee_613910-21429.jpg"
            },
            {
              name: "Holly Morales",
              role: "Espresso Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/flirty-blond-girl-with-blue-eyes-bright-pink-lips-sitting-coffee-shop-chair-drinking-coffee_197531-87.jpg"
            },
            {
              name: "Connor Turner",
              role: "Artisan Baker",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-man-trying-coffee_23-2147689314.jpg"
            },
            {
              name: "Leah Okafor",
              role: "Service Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-brunette-woman-sunglasses-drinks-morning-coffee-cafe_613910-12122.jpg"
            }
          ]}
          stickerText="brewed with care"
        />
      </div>

      <div id="metrics-sticker-band" data-webild-section="MetricsStickerBand" data-webild-section-id="MetricsStickerBand-1" data-section="metrics-sticker-band">
        <MetricsStickerBand
          label="Community ratings"
          title="Ranya's favorite coffee pause"
          sticker="freshly brewed"
          items={[
            {
              value: "4.7",
              label: "google rating",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-coffee-cup-flowers_23-2150249761.jpg",
              imageAlt: "High angle coffee cup and flowers"
            },
            {
              value: "19",
              suffix: "+",
              label: "public reviews",
              imageSrc: "https://img.b2bpic.net/free-photo/hazelnut-cookies-with-hazelnuts-top-view_114579-31146.jpg",
              imageAlt: "Hazelnut cookies with hazelnuts, top view"
            },
            {
              value: "11:30",
              suffix: " PM",
              label: "daily closing time",
              imageSrc: "https://img.b2bpic.net/free-photo/light-bulb-lamp_74190-1179.jpg",
              imageAlt: "Light bulb lamp"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/Favorites"
          title="Coffee and morning bakes"
          items={[
            {
              name: "Americano",
              price: "$3.50",
              imageSrc: "https://img.b2bpic.net/free-photo/white-coffee-cup_74190-1482.jpg",
              imageAlt: "White coffee cup"
            },
            {
              name: "Signature Latte",
              price: "$4.50",
              imageSrc: "https://img.b2bpic.net/free-photo/pouring-coffee-mug-close-up_23-2148937303.jpg",
              imageAlt: "Pouring coffee in mug close up"
            },
            {
              name: "Cold Brew",
              price: "$4.00",
              imageSrc: "https://img.b2bpic.net/free-photo/four-glasses-with-liqueur-put-line_181624-8994.jpg",
              imageAlt: "Four glasses with liqueur put in a line"
            },
            {
              name: "Chocolate Cake",
              price: "$5.00",
              imageSrc: "https://img.b2bpic.net/free-photo/slice-chocolate-cake-wooden-board_114579-17213.jpg",
              imageAlt: "slice of chocolate cake on board"
            },
            {
              name: "Fresh Croissant",
              price: "$3.00",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-breakfast-with-coffee-orange-juice-waffles-croissants-jam-nut-paste-light-top-view_114579-4947.jpg",
              imageAlt: "waffles and croissants on plate"
            },
            {
              name: "Blueberry Muffin",
              price: "$3.50",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-cupcakes-with-sour-cherries-hot-americano_140725-32854.jpg",
              imageAlt: "cupcakes with cherries and coffee"
            },
            {
              name: "Iced Mocha",
              price: "$4.75",
              imageSrc: "https://img.b2bpic.net/free-photo/double-espresso-coffee-mug-with-cinnamon-sticks-coffee-beans-wooden-board_181624-59221.jpg",
              imageAlt: "Double espresso coffee mug with cinnamon sticks and coffee beans on a wooden board"
            }
          ]}
          button={{
            text: "Visit cafe",
            href: "#contact-reserve-form"
          }}
        />
      </div>

      <div id="pricing-workshop-tickets" data-webild-section="PricingWorkshopTickets" data-webild-section-id="PricingWorkshopTickets-1" data-section="pricing-workshop-tickets">
        <PricingWorkshopTickets
          label="Coffee Sessions"
          title="Tastings & Espresso Classes"
          description="Join our skilled baristas for intimate coffee brewing workshops and curated espresso tasting experiences in Ranya."
          featuredTag="Most Popular"
          items={[
            {
              label: "Weekend Class",
              name: "Espresso Masterclass",
              price: "$25",
              period: "per person",
              features: [
                "90 min barista lesson",
                "Hands-on espresso extraction",
                "Free 250g coffee beans"
              ],
              cta: {
                text: "Reserve a spot",
                href: "#contact-reserve-form"
              }
            },
            {
              label: "Private Tasting",
              name: "Artisan Pour-Over",
              price: "$35",
              period: "per person",
              features: [
                "Explore 4 single origins",
                "Guided flavor profiling",
                "Fresh daily pastries"
              ],
              cta: {
                text: "Book tasting",
                href: "#contact-reserve-form"
              },
              featured: true
            },
            {
              label: "Morning Class",
              name: "Brew & Pastry Pairings",
              price: "$30",
              period: "per person",
              features: [
                "Tasting of 3 micro-lots",
                "Paired with fresh bakes",
                "Recipe card to take home"
              ],
              cta: {
                text: "Reserve a spot",
                href: "#contact-reserve-form"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Guest reviews"
          title="Words from our visitors"
          items={[
            {
              name: "Taman Rahmani",
              caption: "Local Guide",
              quote: "Amazing coffee shop with very friendly staff. My favorite place in Ranya now.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-creamy-delicious-cake-with-fresh-fruits-white-surface-birthday-tea-cake-biscuit-sweet-cream_140725-101381.jpg"
            },
            {
              name: "Jagar Baso",
              caption: "Breakfast guest",
              quote: "I had breakfast here this morning and the place is beautiful. The staff are super professional!",
              imageSrc: "https://img.b2bpic.net/free-photo/breakfast-table-setting-with-coffee-pot-toast_23-2151982930.jpg"
            },
            {
              name: "Abdulla Sharify",
              caption: "Regular visitor",
              quote: "Actually perfect coffee and ambiance. Cafe Costath is easily the best coffee spot in town.",
              imageSrc: "https://img.b2bpic.net/free-photo/coffee-cup-with-cookies-flowers-table_23-2148039754.jpg"
            },
            {
              name: "Natalie Murphy",
              caption: "Coffee enthusiast",
              quote: "The espresso is rich and smooth, and the morning pastries are always fresh. A true artisan vibe!",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-holding-coffee-cup_23-2148773546.jpg"
            },
            {
              name: "Nathan Ramirez",
              caption: "Evening guest",
              quote: "Great spot for late coffee runs since they stay open until 11:30 PM. Warm atmosphere and great staff.",
              imageSrc: "https://img.b2bpic.net/free-photo/cute-couple-spend-time-cafe_1157-19330.jpg"
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Reserve Table"
          title="Visit Cafe Costath in Ranya"
          description="We offer dine-in, kerbside pickup, and local delivery in Ranya daily until 11:30 PM."
          submitText="Reserve Table"
          successText="We received your request and will confirm shortly."
          details={[
            "6VVG+PVM, Ranya, Sulaymaniyah",
            "Open daily until 11:30 PM",
            "Call 0750 065 5417"
          ]}
          imageAlt="Cozy interior of Cafe Costath with warm pendant lights"
          stickerText="fresh coffee daily"
          labels={{
            name: "Name",
            email: "Email",
            date: "Date",
            guests: "Guests",
            note: "Special Request"
          }}
        />
      </div>
    </>
  );
}
