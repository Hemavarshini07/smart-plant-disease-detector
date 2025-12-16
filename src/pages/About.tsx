import heroImage from "@/assets/hero-agriculture.jpg";

const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <header className="space-y-2 text-center">
        <h1 className="text-4xl font-bold">About Us</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          At Smart Plant Disease Detector, our mission is to empower farmers with advanced technology that makes
          crop protection easier, faster, and more reliable.
        </p>
      </header>

      <div className="rounded-lg overflow-hidden shadow-md">
        <img src={heroImage} alt="Sustainable agriculture" className="w-full h-72 object-cover" />
      </div>

      <section className="space-y-4">
        <p className="text-muted-foreground">
          Agriculture is the backbone of our society, yet millions of farmers face crop losses every year due to
          undetected plant diseases. We aim to solve this problem by combining artificial intelligence (AI),
          computer vision, and mobile technology into a simple, farmer-friendly solution.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 rounded-lg border bg-white/50">
            <h2 className="text-xl font-semibold mb-3">What our application enables</h2>
            <ul className="space-y-2 text-sm">
              <li>📷 Capture a leaf image using a mobile phone</li>
              <li>🤖 Detect plant diseases instantly using a CNN model trained on PlantVillage</li>
              <li>💡 Get remedies and best practices to control and prevent spread</li>
              <li>📶 Work offline in remote areas with limited internet access</li>
            </ul>
          </div>

          <div className="p-4 rounded-lg border bg-white/50">
            <h2 className="text-xl font-semibold mb-3">Our Vision</h2>
            <p className="text-sm text-muted-foreground">
              To create a sustainable future where farmers harness AI to protect their crops, ensure food security,
              and build a healthier planet.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg border bg-white/50">
            <h3 className="font-semibold mb-1">Innovation in Agriculture</h3>
            <p className="text-sm text-muted-foreground">Applying cutting-edge AI to real farming challenges.</p>
          </div>
          <div className="p-4 rounded-lg border bg-white/50">
            <h3 className="font-semibold mb-1">Farmer-Centric Solutions</h3>
            <p className="text-sm text-muted-foreground">Simple, accessible tools designed for everyday use.</p>
          </div>
          <div className="p-4 rounded-lg border bg-white/50">
            <h3 className="font-semibold mb-1">Accessibility & Simplicity</h3>
            <p className="text-sm text-muted-foreground">Works offline and runs smoothly on affordable devices.</p>
          </div>
        </div>

        <div className="p-4 rounded-lg border bg-white/50">
          <h3 className="font-semibold mb-1">Commitment to Sustainability</h3>
          <p className="text-sm text-muted-foreground">
            Reducing crop losses and resource waste through timely detection and guidance.
          </p>
        </div>
      </section>

      <section className="rounded-lg overflow-hidden shadow-md">
        <img src={heroImage} alt="Healthy crops" className="w-full h-56 object-cover" />
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-lg overflow-hidden border bg-white/50">
          <img src="/img1.jpg" alt="Seedling growth" className="w-full h-64 object-cover" />
        </div>
        <div className="rounded-lg overflow-hidden border bg-white/50">
          <img src="/img2.jpg" alt="Stages of plant growth" className="w-full h-64 object-cover" />
        </div>
      </section>

      <section className="text-muted-foreground">
        We believe in technology for social good—bridging the gap between AI research and real-world farming needs.
        With this system, we hope to reduce crop losses, increase yields, and improve the livelihood of farmers
        worldwide.
      </section>
    </div>
  );
};

export default About;


