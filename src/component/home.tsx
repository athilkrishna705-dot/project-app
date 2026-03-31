import farmImg from "../images/2.avif";
import foodImg from "../images/1.avif";
import menImg from "../images/3.avif";
import plantImg1 from "../images/plant1.avif";
import plantImg2 from "../images/plant2.avif";
import plantImg3 from "../images/3plant.avif";
import plantImg4 from "../images/plant4.avif";
import fruitImg from "../images/4.avif";
import vegImg from "../images/5.avif";


export default function home() {
  return (
    <>
     <div className="w-full min-h-screen bg-[#e9e5db] flex items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-[#2f4638] leading-tight font-serif">
          Discover Fresh <br /> Farm Experiences
        </h1>

        <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed">
          A weekly newsletter bringing you farm stories, dining experiences,
          and expert growing tips. Explore curated farm-to-table dining and
          sustainable agriculture insights.
        </p>
      </div>
    </div>

    <section className="relative w-full h-screen">

      {/* Background Split Images */}
      <div className="grid grid-cols-2 h-full">
        
        {/* Left Image */}
        <div className="overflow-hidden">
          <img
            src={farmImg}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Image */}
        <div className="overflow-hidden">
          <img
            src={foodImg}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

      </div>

      {/* Overlay Form Card */}
      <div className="absolute top-10 left-10 bg-[#e8e6df] p-8 w-[500px] shadow-md">

        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Your Weekly Farm Digest Awaits
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          Join a community of food lovers, growers, and farm enthusiasts
        </p>

        {/* Name Fields */}
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="First name *"
            className="w-1/2 border-b border-gray-400 bg-transparent outline-none py-2"
          />
          <input
            type="text"
            placeholder="Last name *"
            className="w-1/2 border-b border-gray-400 bg-transparent outline-none py-2"
          />
        </div>

        {/* Email */}
        <input
          type="email"
          placeholder="Email *"
          className="w-full border-b border-gray-400 bg-transparent outline-none py-2 mb-6"
        />

        {/* Checkbox */}
        <div className="flex items-center gap-2 mb-6">
          <input type="checkbox" />
          <span className="text-sm text-gray-600">
            Yes, subscribe me to your newsletter.
          </span>
        </div>

        {/* Button */}
        <button className="border border-gray-700 px-6 py-2 rounded-full hover:bg-gray-800 hover:text-white transition">
          Subscribe
        </button>

      </div>

    </section>

    <div className="w-full min-h-screen grid grid-cols-1 md:grid-cols-2" id="about">
      {/* Left Image Section */}
      <div className="w-full h-[400px] md:h-auto">
        <img
          src={menImg}
          alt="Farmer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content Section */}
      <div className="bg-[#e9e4db] px-8 py-12 md:px-16 flex flex-col justify-center">
        <h1 className="text-4xl md:text-5xl font-serif font-semibold text-[#2d3b2f] mb-8">
          Our Story
        </h1>

        {/* Who We Are */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-[#2d3b2f] mb-3">
            Who We Are
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm max-w-lg">
            Faaam is a dedicated weekly newsletter bringing together food
            enthusiasts, growers, and industry experts. Delve into unique farm
            experiences and discover fresh insights on sustainable agriculture.
            Join us to explore the future of farming.
          </p>
        </div>

        {/* Mission */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-[#2d3b2f] mb-3">
            Mission
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm max-w-lg">
            Our mission is to connect individuals passionate about food and
            agriculture, fostering a community that values sustainable farming
            practices.
          </p>
        </div>

        {/* Vision */}
        <div>
          <h2 className="text-xl font-semibold text-[#2d3b2f] mb-3">
            Vision
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm max-w-lg">
            We envision a world where farm-to-table dining experiences are
            accessible to all, promoting a sustainable and inclusive farming
            industry.
          </p>
        </div>
      </div>
    </div>

        <section className="bg-[#dfe6c7] py-16 px-6 md:px-16" id="blog">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
        Our Latest News
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Card 1 */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition duration-300">
          <img src={plantImg1} className="w-full h-48 object-cover" />
          <div className="p-5">
            <p className="text-xs text-gray-500 mb-2">Feb 16</p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Seasonal Eating: Why It Matters & How to Do It
            </h3>
            <p className="text-sm text-gray-600">
              Eating with the seasons isn’t just about flavor—it’s about sustainability, nutrition.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition duration-300">
          <img src={plantImg2} className="w-full h-48 object-cover" />
          <div className="p-5">
            <p className="text-xs text-gray-500 mb-2">Feb 16</p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Farm-to-Table Trends You Need to Try This Year
            </h3>
            <p className="text-sm text-gray-600">
              Farm-to-table is more than just a buzzword—it connects people to fresh food.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition duration-300">
          <img src={plantImg3} className="w-full h-48 object-cover" />
          <div className="p-5">
            <p className="text-xs text-gray-500 mb-2">Feb 16</p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Farm Dinners: How to Host a Magical Outdoor Feast
            </h3>
            <p className="text-sm text-gray-600">
              Enjoy dining under the open sky surrounded by nature’s beauty.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition duration-300">
          <img src={plantImg4} className="w-full h-48 object-cover" />
          <div className="p-5">
            <p className="text-xs text-gray-500 mb-2">Feb 16</p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              The Secret Behind the Best-Tasting Farm Produce
            </h3>
            <p className="text-sm text-gray-600">
              Farm-fresh fruits and vegetables always taste better than store-bought.
            </p>
          </div>
        </div>

      </div>
    </section>

    <section>
    <div className="min-h-screen bg-[#e9e6df] flex items-center justify-center p-6">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CARD */}
        <div className="bg-[#2f4a3c] text-white p-10 md:p-14 rounded-sm max-w-md mx-auto md:mx-0">
          
          <p className="text-xs tracking-widest mb-4 opacity-80">
            Faaam's Friends Monthly Brunch
          </p>

          <h1 className="text-3xl md:text-4xl font-serif font-semibold leading-snug mb-6">
            Homegrown <br /> to Table
          </h1>

          <p className="text-sm leading-relaxed opacity-90 mb-8">
            Share your homegrown crops, and an expert chef will craft a seasonal brunch.
            Celebrate fresh flavors, community, and farm-to-table dining—straight from
            your hands to the plate!
          </p>

          <button className="bg-[#d9e3b2] text-[#2f4a3c] px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition">
            RSVP
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full">
          <img
            src={fruitImg}
            alt="Brunch"
            className="w-full h-full object-cover rounded-sm"
          />
        </div>

      </div>
    </div>
    </section>

        <section className="bg-[#f5f1e8] py-16 px-6 md:px-20 min-h-screen">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-serif text-[#2f3e2f] mb-2">
          Upcoming Community Events
        </h1>
        <p className="text-gray-600 mb-12">
          Open Your Calendars and Save the Dates
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Event 1 */}
          <div className="flex justify-between gap-6">
            <div className="max-w-sm">
              <h2 className="text-lg font-medium text-[#2f3e2f] mb-3">
                Farming Skills Swap
              </h2>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                A hands-on skill-sharing event! Members teach and learn farming techniques, from composting to grafting fruit trees. Share your knowledge and pick up a new skill.
              </p>
              <button className="border border-[#6b7c59] text-[#2f3e2f] px-5 py-1 rounded-full text-sm hover:bg-[#6b7c59] hover:text-white transition">
                RSVP
              </button>
            </div>
            <div className="text-right text-sm text-gray-600 whitespace-nowrap">
              Saturday, March 16
            </div>
          </div>

          {/* Event 2 */}
          <div className="flex justify-between gap-6">
            <div className="max-w-sm">
              <h2 className="text-lg font-medium text-[#2f3e2f] mb-3">
                Fermentation & Pickling Basics
              </h2>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                A hands-on workshop on fermenting and pickling seasonal vegetables. Learn how to preserve your harvest while creating probiotic-rich foods.
              </p>
              <button className="border border-[#6b7c59] text-[#2f3e2f] px-5 py-1 rounded-full text-sm hover:bg-[#6b7c59] hover:text-white transition">
                RSVP
              </button>
            </div>
            <div className="text-right text-sm text-gray-600 whitespace-nowrap">
              Sunday, April 5
            </div>
          </div>

          {/* Event 3 */}
          <div className="flex justify-between gap-6">
            <div className="max-w-sm">
              <h2 className="text-lg font-medium text-[#2f3e2f] mb-3">
                Sunset Harvest & Picnic
              </h2>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Join us for an evening harvest followed by a communal picnic with fresh-picked produce. A perfect way to connect with nature and fellow farm lovers.
              </p>
              <button className="border border-[#6b7c59] text-[#2f3e2f] px-5 py-1 rounded-full text-sm hover:bg-[#6b7c59] hover:text-white transition">
                RSVP
              </button>
            </div>
            <div className="text-right text-sm text-gray-600 whitespace-nowrap">
              Friday, July 12
            </div>
          </div>

          {/* Event 4 */}
          <div className="flex justify-between gap-6">
            <div className="max-w-sm">
              <h2 className="text-lg font-medium text-[#2f3e2f] mb-3">
                Regenerative Farming Talk & Tour
              </h2>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Take a guided farm tour and learn about regenerative farming techniques that improve soil health, biodiversity, and sustainability.
              </p>
              <button className="border border-[#6b7c59] text-[#2f3e2f] px-5 py-1 rounded-full text-sm hover:bg-[#6b7c59] hover:text-white transition">
                RSVP
              </button>
            </div>
            <div className="text-right text-sm text-gray-600 whitespace-nowrap">
              Sunday, October 17
            </div>
          </div>

          {/* Event 5 */}
          <div className="flex justify-between gap-6">
            <div className="max-w-sm">
              <h2 className="text-lg font-medium text-[#2f3e2f] mb-3">
                Grow Your Own Herbs at Home
              </h2>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                A workshop on herb gardening, covering soil prep, planting, and maintenance. Take home potted herbs and start your own kitchen garden.
              </p>
              <button className="border border-[#6b7c59] text-[#2f3e2f] px-5 py-1 rounded-full text-sm hover:bg-[#6b7c59] hover:text-white transition">
                RSVP
              </button>
            </div>
            <div className="text-right text-sm text-gray-600 whitespace-nowrap">
              Tuesday, November 23
            </div>
          </div>

          {/* Event 6 */}
          <div className="flex justify-between gap-6">
            <div className="max-w-sm">
              <h2 className="text-lg font-medium text-[#2f3e2f] mb-3">
                Winter Market & Seed Swap
              </h2>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Trade seeds, homegrown produce, and homemade goods at our seasonal market. A great way to stock up and support local growers.
              </p>
              <button className="border border-[#6b7c59] text-[#2f3e2f] px-5 py-1 rounded-full text-sm hover:bg-[#6b7c59] hover:text-white transition">
                RSVP
              </button>
            </div>
            <div className="text-right text-sm text-gray-600 whitespace-nowrap">
              Saturday, December 7
            </div>
          </div>

        </div>
      </div>
    </section>

        <section className="min-h-screen flex flex-col md:flex-row">

      {/* LEFT SIDE */}
      <div className="bg-[#cfd8a6] md:w-1/2 px-10 py-16 flex items-start justify-center">
        <div className="max-w-md">
          <h1 className="text-4xl md:text-5xl font-serif text-[#2f3e2f] mb-6 leading-tight">
            Faaaarm by the Numbers
          </h1>
          <p className="text-sm text-[#2f3e2f] leading-relaxed">
            Get a glimpse of Faaaarm’s impact! From shared harvests to thriving events, these numbers tell the story of our growing farm-to-table community.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="bg-[#2f4a3a] md:w-1/2 px-8 py-16 flex flex-col gap-10">

        {/* CARD 1 */}
        <div className="bg-[#f5f1e8] p-8 shadow-sm">
          <h2 className="text-6xl font-serif text-[#2f3e2f] mb-2">100+</h2>
          <p className="text-sm text-gray-700 mb-4">
            Local Farmers & Growers
          </p>
          <p className="text-xs text-gray-600 leading-relaxed">
            Benefits of Farm-to-Table Dining and Sustainable Agriculture
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-[#f5f1e8] p-8 shadow-sm">
          <h2 className="text-6xl font-serif text-[#2f3e2f] mb-2">80%</h2>
          <p className="text-sm text-gray-700 mb-4">
            Members Grow Their Own Food
          </p>
          <p className="text-xs text-gray-600 leading-relaxed">
            A survey found that 80% of Faaaarm members grow at least some of their own produce, from backyard gardens to full-scale farms.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-[#f5f1e8] p-8 shadow-sm">
          <h2 className="text-6xl font-serif text-[#2f3e2f] mb-2">12K+</h2>
          <p className="text-sm text-gray-700 mb-4">
            Organic Meals Served
          </p>
          <p className="text-xs text-gray-600 leading-relaxed">
            Through our farm-to-table events and collaborations, over 12,000 organic meals have been enjoyed by our community!
          </p>
        </div>

        {/* CARD 4 */}
        <div className="bg-[#f5f1e8] p-8 shadow-sm">
          <h2 className="text-6xl font-serif text-[#2f3e2f] mb-2">90%</h2>
          <p className="text-sm text-gray-700 mb-4">
            Committed to Sustainability
          </p>
          <p className="text-xs text-gray-600 leading-relaxed">
            A community survey showed that 90% of Faaaarm members actively practice sustainable farming and ethical food sourcing.
          </p>
        </div>

      </div>
    </section>

    <footer className="w-full">

      {/* TOP IMAGE */}
      <div className="w-full h-[300px] md:h-[400px]">
        <img
          src={vegImg} 
          alt="farm"
          className="w-full h-full object-cover"
        />
      </div>

      {/* FOOTER CONTENT */}
      <div className="bg-[#2f4a3a] text-white px-8 md:px-16 py-12" id="contact">

        {/* BRAND */}
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-serif flex items-center gap-3">
            🌱 The Faaaarm Feed
          </h2>
        </div>

        {/* INFO ROW */}
        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* LEFT */}
          <div className="text-sm space-y-2">
            <p>123-456-7890</p>
            <p className="underline cursor-pointer">info@mysite.com</p>
            <p>
              500 Terry Francine St. San Francisco, CA 94158
            </p>
          </div>

          {/* RIGHT */}
          <div className="text-sm text-left md:text-right space-y-2">
            <p>© 2035 by The Faaaarm Feed.</p>
            <p>Powered and secured by Wix</p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-400 my-8"></div>

        {/* BOTTOM LINKS */}
        <div className="flex flex-col md:flex-row justify-between text-sm">
          <div className="space-y-2">
            <p className="cursor-pointer hover:underline">Privacy Policy</p>
            <p className="cursor-pointer hover:underline">
              Accessibility Statement
            </p>
          </div>
        </div>

      </div>
    </footer>

    </>
  );
}