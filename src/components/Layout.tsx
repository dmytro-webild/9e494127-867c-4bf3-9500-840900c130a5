import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="stripes">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Cafe Costath"
          navItems={[
            {
              name: "Menu",
              href: "#product"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Team",
              href: "#team-tilt-portraits"
            },
            {
              name: "Workshops",
              href: "#pricing-workshop-tickets"
            },
            {
              name: "Contact",
              href: "#contact-reserve-form"
            }
          ]}
          primaryButton={{
            text: "Visit Us",
            href: "#contact-reserve-form"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="stripes">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Cafe Costath"
          stickerText="artisan coffee"
          newsletterTitle="Newsletter"
          emailLabel="Email*"
          emailPlaceholder="info@cafecostath.com"
          submitText="Subscribe"
          imageSrc="https://img.b2bpic.net/free-photo/full-shot-business-owner-standing-outdoors_23-2149434497.jpg"
          imageAlt="Man standing in front of Cafe Costath entrance in Ranya"
          caption="/Your artisan coffee pause in Ranya"
          columns={[
            {
              title: "Address",
              items: [
                {
                  label: "6VVG+PVM, Ranya, Sulaymaniyah Governorate"
                },
                {
                  label: "Directions",
                  href: "#contact-reserve-form"
                }
              ]
            },
            {
              title: "Hours",
              items: [
                {
                  label: "Open daily until 11:30 PM"
                },
                {
                  label: "Dine-in, pickup & delivery"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "0750 065 5417",
                  href: "tel:07500655417"
                },
                {
                  label: "info@cafecostath.com",
                  href: "mailto:info@cafecostath.com"
                }
              ]
            },
            {
              title: "Socials",
              items: [
                {
                  label: "Instagram",
                  href: "https://instagram.com"
                },
                {
                  label: "Facebook",
                  href: "#"
                }
              ]
            },
            {
              title: "Pages",
              items: [
                {
                  label: "Home",
                  href: "#hero"
                },
                {
                  label: "Menu",
                  href: "#product"
                },
                {
                  label: "Reviews",
                  href: "#testimonial"
                },
                {
                  label: "Visit Us",
                  href: "#contact-reserve-form"
                }
              ]
            }
          ]}
          copyright="© 2026 Cafe Costath. All rights reserved."
          credit="Artisan Coffee in Ranya"
          successText="You are on the list for coffee updates"
          ariaLabel="Footer"
        />
      </footer>
    </div>
  );
}
