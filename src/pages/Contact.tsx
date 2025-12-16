import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = import.meta.env.VITE_CONTACT_API_URL as string | undefined;
    if (!endpoint) {
      toast({ title: "Configuration error", description: "Missing VITE_CONTACT_API_URL", variant: "destructive" as any });
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      toast({ title: "Message sent", description: "Thanks for reaching out!" });
      setSubmitted(true);
    } catch (err) {
      toast({ title: "Send failed", description: "Please try again later.", variant: "destructive" as any });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      {!submitted ? (
        <>
          <p className="text-muted-foreground">We'd love to hear from you. Send us a message.</p>
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">Name</label>
              <input
                id="name"
                className="w-full border rounded-md px-3 py-2"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <input
                id="email"
                type="email"
                className="w-full border rounded-md px-3 py-2"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <textarea
                id="message"
                className="w-full border rounded-md px-3 py-2 h-32"
                placeholder="How can we help?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <button type="submit" className="border px-4 py-2 rounded-md" disabled={loading}>
              {loading ? "Sending..." : "Send"}
            </button>
          </form>
        </>
      ) : (
        <div className="space-y-4">
          <p className="text-muted-foreground">Thanks, we received your message.</p>
          <div className="rounded-lg border p-4 bg-white/50">
            <h2 className="font-semibold mb-2">Your submission</h2>
            <p><span className="font-medium">Name:</span> {name || "—"}</p>
            <p><span className="font-medium">Email:</span> {email || "—"}</p>
            <p><span className="font-medium">Message:</span> {message || "—"}</p>
          </div>
          <div className="rounded-lg border p-4 bg-white/50 space-y-2">
            <h2 className="font-semibold">Reach us directly</h2>
            <p>
              Gmail: <a href="mailto:greendoctor@example.com" className="underline">greendoctor@example.com</a>
            </p>
            <p>
              Website: <a href="https://greendoctor.example.com" target="_blank" rel="noreferrer" className="underline">greendoctor.example.com</a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;


