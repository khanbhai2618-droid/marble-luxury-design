export function Footer() {
  return (
    <footer className="bg-background border-t border-primary/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          
          <div>
            <h4 className="text-2xl font-serif text-primary mb-4">The Marble Atelier</h4>
            <p className="text-muted-foreground text-sm font-light max-w-xs mx-auto md:mx-0">
              Preserving the sacred art of stone cutting. Heirloom pieces crafted for generations to come.
            </p>
          </div>

          <div>
            <h5 className="text-sm font-sans uppercase tracking-widest text-foreground mb-6">Collections</h5>
            <ul className="space-y-3 text-muted-foreground text-sm font-light">
              <li><a href="#mandirs" className="hover:text-primary transition-colors">Marble Mandirs</a></li>
              <li><a href="#tabletops" className="hover:text-primary transition-colors">Custom Table Tops</a></li>
              <li><a href="#inlay" className="hover:text-primary transition-colors">Inlay Work</a></li>
              <li><a href="#custom" className="hover:text-primary transition-colors">Custom Designs</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-sans uppercase tracking-widest text-foreground mb-6">Connect</h5>
            <ul className="space-y-3 text-muted-foreground text-sm font-light">
              <li>
                <a
                  href="https://wa.me/918076599772"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-whatsapp"
                >
                  WhatsApp: +91 80765 99772
                </a>
              </li>
              <li>Instagram</li>
              <li>Pinterest</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs tracking-widest uppercase">
            © {new Date().getFullYear()} The Marble Atelier. All rights reserved.
          </p>
          <p className="text-primary text-sm font-serif italic">
            Crafted with Passion
          </p>
        </div>
      </div>
    </footer>
  );
}
