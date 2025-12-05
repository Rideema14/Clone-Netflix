function Footer() {
  const links = [
    ["FAQ", "Help Center", "Account", "Media Center", "Ways to Watch"],
    ["Terms of Use", "Privacy", "Cookie Preferences", "Corporate Information", "Contact Us"],
    ["Gift Cards", "Jobs", "Redeem Gift Cards", "Buy Gift Cards", "Legal Notices"],
    ["Blog", "Impressum", "Developers", "Privacy Settings", "Help"]
  ];

  return (
    <footer className="bg-black text-gray-400 py-12 px-6 md:px-20">
      {/* Contact */}
      <div className="mb-8 text-lg underline cursor-pointer">Questions? Contact us.</div>

      {/* Links grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
        {links.map((column, idx) => (
          <ul key={idx} className="space-y-2">
            {column.map((link, i) => (
              <li key={i} className="hover:underline cursor-pointer">{link}</li>
            ))}
          </ul>
        ))}
      </div>

      {/* Language selector */}
      <div className="mb-8">
        <select className="bg-black text-white border border-gray-500 py-2 px-4 rounded cursor-pointer">
          <option value="English">English</option>
          <option value="Arabic">Arabic</option>
        </select>
      </div>

      {/* Bottom legal */}
      <div className="text-gray-500 text-sm space-y-2">
        <div>Netflix Norway</div>
        <div>
          This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
          <span className="text-blue-500 underline cursor-pointer">Learn more</span>.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
