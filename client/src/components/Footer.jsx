import React from "react";

const Footer = () => {
  return (
    <div className="bg-indigo-500 text-indigo-100 px-4 pt-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8">
      <div className="grid gap-16 row-gap-10 mb-8 lg:grid-cols-6">
        {/* Logo + Text */}
        <div className="md:max-w-md lg:col-span-2">
          <a
            href="/"
            aria-label="Go home"
            title="Company"
            className="inline-flex items-center"
          >
            <svg
              className="w-8 text-white"
              viewBox="0 0 24 24"
              strokeLinejoin="round"
              strokeWidth="2"
              strokeLinecap="round"
              strokeMiterlimit="10"
              stroke="currentColor"
              fill="none"
            >
              <rect x="3" y="1" width="7" height="12" />
              <rect x="3" y="17" width="7" height="6" />
              <rect x="14" y="1" width="7" height="6" />
              <rect x="14" y="11" width="7" height="12" />
            </svg>
            <span className="ml-2 text-xl font-bold uppercase text-white">
              Company
            </span>
          </a>
          <div className="mt-4 lg:max-w-sm">
            <p className="text-sm">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium.
            </p>
            <p className="mt-4 text-sm">
              Eaque ipsa quae ab illo inventore veritatis et quasi architecto
              beatae vitae dicta sunt explicabo.
            </p>
          </div>
        </div>

        {/* Column Links */}
        <div className="grid grid-cols-2 gap-5 row-gap-8 lg:col-span-4 md:grid-cols-4">
          <div>
            <p className="font-semibold text-white tracking-wide">Category</p>
            <ul className="mt-2 space-y-2">
              {["News", "World", "Games", "References"].map((item) => (
                <li key={item}>
                  <a
                    href="/"
                    className="text-indigo-100 transition-colors duration-300 hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white tracking-wide">Business</p>
            <ul className="mt-2 space-y-2">
              {[
                "Web",
                "eCommerce",
                "Business",
                "Entertainment",
                "Portfolio",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="/"
                    className="text-indigo-100 transition-colors duration-300 hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white tracking-wide">Apples</p>
            <ul className="mt-2 space-y-2">
              {[
                "Media",
                "Brochure",
                "Nonprofit",
                "Educational",
                "Projects",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="/"
                    className="text-indigo-100 transition-colors duration-300 hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white tracking-wide">Cherry</p>
            <ul className="mt-2 space-y-2">
              {["Infopreneur", "Personal", "Wiki", "Forum"].map((item) => (
                <li key={item}>
                  <a
                    href="/"
                    className="text-indigo-100 transition-colors duration-300 hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-indigo-300 pt-5 pb-10">
        <p className="text-sm text-center text-indigo-100">
          © Copyright 2020 Lorem Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
