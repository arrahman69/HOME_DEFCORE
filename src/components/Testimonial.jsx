import React from "react";

const testimonials = [
  {
    id: 1,
    name: "MD LItan MOLLA",
    role: "Happy Customer",
    message:
      "HomeDecorএই দামে এত ভালো সোফা আশা করিনি, সত্যিই ভ্যালু ফর মানি!",
    image: "https://scontent.fzyl2-2.fna.fbcdn.net/v/t39.30808-6/494051111_1471710900902387_9134692044087367243_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeGzSQLx6yfsoSkCZdOSz5puG6aUYilEkxobppRiKUSTGhocCZlJTKbVp7F1sn3hBtsWZHghsyWem_5O_GeDfy17&_nc_ohc=vE9vGzzUtfUQ7kNvwEN8Rto&_nc_oc=Adl80kGNWK2xjk-wMHpp9p1vWVLxAYvALSSX0poz-tZbLAy7CDXvGKz982swFID9Dnk&_nc_zt=23&_nc_ht=scontent.fzyl2-2.fna&_nc_gid=5YMeUknNvztIS1TFabG3VQ&oh=00_AfdTiuJxfv6mhw17aF7nwllfwl-u-6Ns3y5W8y_KjAiXpw&oe=68EB42C4",
  },
  {
    id: 2,
    name: "UDoy KUmar DAS",
    role: "Design Expert",
    message:
"Interior projects-এর জন্য perfect choice — durability আর look দুটোই amazing!",
    image: "https://scontent.fzyl2-2.fna.fbcdn.net/v/t39.30808-6/463900769_468003016288104_3461590177908047634_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeEfGok2sB_dZu2NYoGISOGHrhdq1QEFyjCuF2rVAQXKMG4tAOjQewptNeS4ffrhMbGjkFydZj3u65rOD3uBlico&_nc_ohc=TrjgwgU1FqEQ7kNvwHsbeKK&_nc_oc=AdnAfLiKosunrZbL0qchLQlRCCA5hXPqIc8uT22KtCPCCDLQuo5OqIFELzQBEmUXek0&_nc_zt=23&_nc_ht=scontent.fzyl2-2.fna&_nc_gid=81PoS96Ol73w8o4fvapNdA&oh=00_AffUbA2BEHCh4zp8pyE4G62NnX5nMga5GqxMj5pZAnSEjw&oe=68EB2CD9",
  },
  {
    id: 3,
    name: "Md RIYAJ AKANDA",
    role: "Businessman",
    message:
"ডেলিভারিটাও সময়মতো পেয়েছি, প্যাকেজিং নিখুঁত ছিল।",
    image: "https://avatars.githubusercontent.com/u/209346122?v=4",
  },
];

const Testimonial = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Why Customers Love <span className="text-teal-500">HomeDecor</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-gray-50 shadow-md rounded-2xl p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center mb-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-14 h-14 rounded-full border-2 border-teal-500"
                />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {t.name}
                  </h3>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic">“{t.message}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
