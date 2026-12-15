"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { About, SocialHandle } from "../utils/interface";
import { cn } from "../utils/cn";
import Link from "next/link";
import {
  Container,
  SectionHeading,
  SectionLabel,
  TextReveal,
} from "./ui/Typography";
import { SlideIn, Transition } from "./ui/Transitions";
import { Input, Textarea } from "./ui/Input";

interface ContactProps {
  email: string;
  social_handle: SocialHandle[];
  about: About;
}
const Contact = ({ email, social_handle, about }: ContactProps) => {
  const [status, setStatus] = useState<"SENDING" | "DONE" | "ERROR" | "IDLE">(
    "IDLE",
  );
  const [statusText, setStatusText] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const isSending = status === "SENDING";

  /* `required` alone accepts a field of only spaces, so check the trimmed
     values before letting the submit button enable. */
  const isComplete = Object.values(formData).every(
    (value) => value.trim().length > 0,
  );

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    /* Guard against a double submit while a send is already in flight */
    if (status === "SENDING") return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    /* Without this the SDK throws a cryptic error at the user; a missing
       key is a deploy problem, so say something they can act on. */
    if (!serviceId || !templateId || !publicKey) {
      setStatus("ERROR");
      setStatusText(
        `Email isn't configured right now — please reach me at ${email}.`,
      );
      console.error("EmailJS environment variables are missing.");
      return;
    }

    setStatus("SENDING");
    setStatusText("Sending your message…");

    try {
      const templateParams = {
        from_name: formData.name.trim(),
        from_email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        to_email: email,
      };

      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey,
      );

      if (response.status === 200) {
        setStatus("DONE");
        setStatusText("Message sent — I'll get back to you soon.");
        setFormData({ email: "", message: "", name: "", subject: "" });
      } else {
        /* A non-200 resolves rather than throwing, so it needs its own
           branch — otherwise the form silently appears to hang. */
        throw new Error(`Unexpected response status ${response.status}`);
      }
    } catch (error: unknown) {
      setStatus("ERROR");
      setStatusText(
        `Couldn't send that — please email me directly at ${email}.`,
      );
      console.error("Error sending message:", error);
    }
  };

  useEffect(() => {
    /* Only the terminal states auto-dismiss; SENDING stays until it
       resolves, however long that takes. */
    if (status === "DONE" || status === "ERROR") {
      const timer = setTimeout(
        () => setStatus("IDLE"),
        status === "ERROR" ? 6000 : 4000,
      );

      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <motion.section
      className="relative overflow-hidden scroll-mt-24"
      id="contact"
    >
      <AnimatePresence initial={false}>
        {status !== "IDLE" && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            /* Sits below the fixed header so it never covers the menu
               button, and grows with its text instead of a fixed height. */
            className={cn(
              "fixed right-4 top-20 z-[80] flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-xl border border-border bg-secondary/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:w-[340px] md:top-24",
              status === "ERROR" && "border-red-500/50 bg-red-500/15",
              status === "DONE" && "border-primary/50 bg-primary/15",
            )}
          >
            {status === "SENDING" && (
              <span
                aria-hidden="true"
                className="size-4 shrink-0 animate-spin rounded-full border-2 border-foreground/25 border-t-primary"
              />
            )}
            <p className="text-sm font-medium leading-snug text-foreground">
              {statusText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <span className="blob size-1/2 absolute top-20 -right-24 blur-[140px] -z-10 opacity-40" />
      <Container className="pt-20 md:pt-28">
        <SectionLabel index="07">Contact</SectionLabel>
        <SectionHeading className="pb-6">
          <SlideIn className="text-foreground/30">
            Interested in talking,
          </SlideIn>{" "}
          <SlideIn>let&apos;s do it.</SlideIn>
        </SectionHeading>
        {/* Form gets ~60%, details ~40% — the old layout let the form
            stretch and stranded the contact info at the far edge. */}
        <div className="grid gap-12 pt-6 md:grid-cols-[1.4fr_1fr] md:gap-20">
          <form className="w-full space-y-5" onSubmit={handleSubmit}>
            <div className="flex gap-4">
              <Transition className="w-full">
                <label htmlFor="name" className="sr-only">
                  Full name
                </label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Full name"
                  autoComplete="name"
                  maxLength={100}
                  className="border-0 border-b border-border rounded-none px-0 py-3 transition-colors duration-300 focus-visible:border-primary placeholder:text-foreground/35"
                  required
                  disabled={isSending}
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </Transition>
              <Transition className="w-full">
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <Input
                  id="email"
                  name="email"
                  placeholder="Email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  className="border-0 border-b border-border rounded-none px-0 py-3 transition-colors duration-300 focus-visible:border-primary placeholder:text-foreground/35"
                  required
                  disabled={isSending}
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </Transition>
            </div>
            <div className="space-y-2">
              <Transition>
                <label htmlFor="subject" className="sr-only">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Enter the subject"
                  maxLength={150}
                  className="border-0 border-b border-border rounded-none px-0 py-3 transition-colors duration-300 focus-visible:border-primary placeholder:text-foreground/35"
                  required
                  disabled={isSending}
                  value={formData.subject}
                  onChange={handleInputChange}
                />
              </Transition>
            </div>
            <div className="space-y-2">
              <Transition>
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <Textarea
                  className="min-h-[120px] rounded-none border-0 border-b border-border resize-none px-0 py-3 transition-colors duration-300 focus-visible:border-primary placeholder:text-foreground/35"
                  id="message"
                  name="message"
                  placeholder="Enter your message"
                  maxLength={3000}
                  required
                  disabled={isSending}
                  value={formData.message}
                  onChange={handleInputChange}
                />
              </Transition>
            </div>
            <div>
              <Transition>
                <motion.button
                  whileHover="whileHover"
                  initial="initial"
                  className="relative overflow-hidden rounded-full bg-primary px-8 py-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:scale-[1.03] disabled:pointer-events-none disabled:opacity-50"
                  type="submit"
                  disabled={isSending || !isComplete}
                  aria-busy={isSending}
                >
                  <TextReveal className="uppercase">
                    {status === "SENDING" ? "Sending..." : "Discuss project"}
                  </TextReveal>
                </motion.button>
              </Transition>
            </div>
          </form>
          <div className="flex flex-col">
            <div className="pb-8">
              <Transition>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-primary">
                  Get in touch
                </span>
              </Transition>
              <div className="font-display text-xl md:text-[1.6rem] leading-tight tracking-tight py-4 break-words">
                <Transition>
                  <Link
                    href={`mailto:${email}`}
                    className="transition-colors duration-300 hover:text-primary"
                  >
                    {email}
                  </Link>
                </Transition>
              </div>
              <Transition>
                <div className="pb-1 text-foreground/60">
                  <Link
                    href={`tel:${about.phoneNumber}`}
                    className="transition-colors duration-300 hover:text-primary"
                  >
                    {about.phoneNumber}
                  </Link>
                </div>
              </Transition>
              <Transition>
                <div className="text-foreground/60">{about.address}</div>
              </Transition>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-auto border-t border-border pt-5 font-mono text-[0.72rem] uppercase tracking-[0.14em]">
              {social_handle.map((social, index) =>
                social.enabled ? (
                  <Transition
                    key={social._id}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <Link
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/50 transition-colors duration-300 hover:text-primary"
                    >
                      <TextReveal>{social.platform}</TextReveal>
                    </Link>
                  </Transition>
                ) : null,
              )}
            </div>
          </div>
        </div>
      </Container>
      <footer className="mt-20 border-t border-border">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-6 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-foreground/40">
          <Transition>
            <div>&copy; {new Date().getFullYear()} Ayush Gupta</div>
          </Transition>
          <Transition>
            <p>
              Designed &amp; built by{" "}
              <Link
                href={"https://twitter.com/Ayushh_gif"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/70 transition-colors duration-300 hover:text-primary"
              >
                @Ayushh_gif
              </Link>
            </p>
          </Transition>
        </Container>
      </footer>
    </motion.section>
  );
};

export default Contact;
