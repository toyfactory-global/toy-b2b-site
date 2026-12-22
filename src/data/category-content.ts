// Editorial body + FAQ for the four collection pages.
// Category pages were 400-600 words with no H2 and no FAQ markup, while sitting
// at position 37-60 in Search Console. This is the content that fixes that.
// Every claim here is either from products.json, factory.json, or generic trade
// practice; nothing asserts a certificate or a capability the SGS report does not record.

export interface CategoryFaq { q: string; a: string }
export interface CategorySection { h2: string; paras: string[] }

export const categoryContent: Record<string, { sections: CategorySection[]; faqs: CategoryFaq[] }> = {
  'Track Toys': {
    sections: [
      {
        h2: 'What actually separates the nine track sets',
        paras: [
          'The collection is not one product with nine colours. It is four different constructions: 3D stereo tracks built from many small pieces, magnetic levitation cars that ride a rail, dinosaur storage tracks that fold the track into a case, and electric train sets. A buyer choosing between them is choosing a price point and a shelf story, not comparing like with like.',
          'Construction sets are sold on piece count because that is what the box promises. Levitation and electric sets are sold on the mechanism. That is why the levitation car, which carries no piece count in its name at all, costs more than the 121-piece 3D track set — the cost sits in the motor and magnets, not in the plastic volume.',
        ],
      },
      {
        h2: 'The carton decides the container, the piece count does not',
        paras: [
          'Track sets have the widest carton spread in the catalogue. One model ships 430 cartons to a 20GP; another ships 85. Same container, same freight invoice, five times the product. If you plan a container by unit price you will be wrong about the load, and the error only shows up when the booking is made.',
          'Every product page lists pieces per carton, carton dimensions and CBM, and the packing dataset puts all of them in one downloadable table. Multiply cartons by pieces per carton to get the real piece count per container, and treat the 28 CBM figure as an assumption to check with your forwarder rather than a measurement of your own loading.',
        ],
      },
      {
        h2: 'Building a range for one shelf',
        paras: [
          'Most buyers take three constructions rather than nine: an entry construction set at the low price, a mid-price magnetic or dinosaur set, and one premium box for gifting. That covers the shelf without tying up cash in nine minimums.',
          'Minimums here run from thirty pieces on one model to 180 on the largest sets, and the lowest cash commitment is not the lowest unit price. Check the MOQ column before you fall in love with a price.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the minimum order quantity for track toys?', a: 'It ranges from 30 pieces on the smallest model to 180 on the largest sets. Because a carton holds a fixed number of pieces, the minimum expressed in cartons is the number to compare — the product page shows both next to each other.' },
      { q: 'How many track toy cartons fit in a 20GP container?', a: 'Between 85 and 430 cartons across these nine models, because carton volume ranges from about 0.065 to 0.327 CBM. The container figure assumes 28 CBM of usable space; confirm the usable volume with your forwarder.' },
      { q: 'Can I mix track sets with other categories in one container?', a: 'Yes. All four collections load from Shantou or Shenzhen, and mixed containers are normal on a first order. Add the CBM of every carton on your list and compare the total against the container.' },
      { q: 'Do you supply spare cars or track pieces?', a: 'That is answered per item number rather than as a general policy. Ask about the model you are considering and the answer comes in writing with the quotation.' },
      { q: 'Why does the magnetic levitation set cost more than a larger construction set?', a: 'Because the cost is in the mechanism — magnets, drive and battery compartment — rather than in the number of plastic parts. Piece count is a poor guide to manufacturing cost in this category.' },
    ],
  },

  'Bubble Toys': {
    sections: [
      {
        h2: 'Two buying intents in one collection',
        paras: [
          'Bubble machines sell to two different customers. One wants high-volume giveaway stock at the lowest unit price; the other wants an event-grade machine that runs for hours and can be rented out. The ten models cover both, and the price spread across them is the widest in the catalogue.',
          'The four groups are industrial garden-lamp machines, multi-hole electric bubble guns, tank-fed automatic machines, and novelty shapes — dinosaur egg, rocket, magic wand, sunflower — that sell on shelf appeal. Novelty shapes are not weaker machines; they are a different purchase decision.',
        ],
      },
      {
        h2: 'Carton volume moves the freight more than the unit price',
        paras: [
          'Bubble machines are bulky and light, so freight is decided by volume. Two models with similar unit prices can differ by more than half in carton CBM, and that difference lands on every unit you ship. The value density column on the model pages — the value of a carton divided by its volume — is the fastest way to see which lines pay for their own freight.',
          'This is also why a low unit price can be a trap on a first order: the cheapest model per piece often has the highest minimum, so the cash to enter is several times that of a mid-priced model. The MOQ column and the price column have to be read together.',
        ],
      },
      {
        h2: 'Fluid, batteries and what to confirm per model',
        paras: [
          'Bubble machines are consumable products — the buyer needs refill fluid — and the fluid question is answered per model: whether it ships with the unit, what volume, and whether refills are available. Ask before you price a retail bundle, because a machine with no refill supply is a returns problem waiting to happen.',
          'Power format also differs between models. Battery and plug-in units reach different markets and need different packaging. Confirm the power specification for the exact item number in writing rather than inferring it from a photo.',
        ],
      },
      {
        h2: 'Bulk bubble guns: what the term means in a quote',
        paras: [
          'A buyer asking for bulk bubble guns usually means one of two things: the multi-hole electric guns sold to event operators and rental companies, or the whole automatic bubble machine range bought by the carton. The quote looks the same but the cartons do not — a gun that ships 48 to a carton and a garden lamp that ships 36 to a carton land in very different freight brackets.',
          'So ask for the carton count first and the piece count second. Bulk pricing is volume pricing on a specific model, and the volume is expressed in cartons because that is the unit the factory actually builds.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the MOQ for wholesale bubble machines?', a: 'Between 72 and 720 pieces depending on the model, set by the carton. Expressed in cartons the minimums range from 2 to 20, which is the figure to use when planning storage or a container.' },
      { q: 'What does bulk bubble gun pricing mean?', a: 'It means the unit price at the volume you actually order, not a discount code. The published price is the first tier; at the minimum of a high-volume model the figure is quoted per order, because a 720-piece run and a 72-piece run are not the same production problem.' },
      { q: 'Which bubble machine is cheapest to start with?', a: 'Not the one with the lowest unit price. The lowest-priced model has a high minimum, so the cash needed to enter is several times that of a mid-priced model with a smaller minimum. Compare MOQ × unit price, not unit price alone.' },
      { q: 'Is bubble fluid included with the machine?', a: 'It depends on the model — tank-fed units are built around standard bubble fluid, but whether fluid ships in the box and in what volume is confirmed per item number. Ask before you build a retail bundle around it.' },
      { q: 'How many bubble machines fit in a container?', a: 'Cartons per 20GP range from about 100 to 245 across these ten models, depending on carton volume. Multiply by pieces per carton for the piece count; the figure assumes 28 CBM of usable space.' },
      { q: 'Do you provide test reports for bubble machines?', a: 'Testing scope varies by model and by destination market, so it is answered per item number rather than as a catalogue-wide claim. Tell us the model and the country and the reply states what exists for that combination.' },
    ],
  },

  'Educational Toys': {
    sections: [
      {
        h2: 'What is in the collection',
        paras: [
          'Seven models split into two kinds: build-and-assemble kits such as the solar robot and the DIY bouquet set, and screen-free interactive devices such as the phonics reader, the drawing mat and the motorised pottery and clay machines. The pottery and clay units carry the highest unit cost because they include a motorised turntable, not a moulded plastic body.',
          'That split matters for the buyer. Kits are sold on what the child makes; devices are sold on what the child does. They sit on different shelves and appeal to different buyers, even though both are filed as educational.',
        ],
      },
      {
        h2: 'Value density is the number that pays the freight',
        paras: [
          'Educational toys have the widest spread of value per cubic metre in the catalogue — roughly fifteen times between the densest small-carton model and the bulkiest one. If freight is a large share of your landed cost, that difference matters more than a dollar of unit price.',
          'This is not an argument for stocking only dense products. A range needs variety. It is an argument for knowing which lines carry the freight bill and which ones you are subsidising.',
        ],
      },
      {
        h2: 'Age marking and paperwork are item-level facts',
        paras: [
          'Age grading, small-part warnings and test reports are properties of a specific model and a specific destination market. Where the supplier artwork prints an age, the product page shows it; where it does not, the page stays silent rather than inventing a figure.',
          'For a school or catalogue order, send the item number and the destination country. The reply states the age marking and what documentation exists for that combination, in writing, before you commit.',
        ],
      },
      {
        h2: 'Wholesale learning toys: what to check before a school order',
        paras: [
          'Wholesale learning toys move on a different clock from retail toys. A school or catalogue buyer works to a term date and a budget line, not to a shelf date, and needs the item to still be available when the reorder comes. That makes three things matter more than unit price: the item number staying the same, the carton fitting the storage room, and the age marking being printed rather than implied.',
          'A practical way to compare suppliers is to ask each one for the same three figures on the same model — MOQ in cartons, CBM per carton, and the lead time from order confirmation. The answers that come back without hesitation are usually the ones that hold up in production.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the MOQ for educational toys?', a: 'Between 50 and 180 pieces across these seven models, set by the carton. Expressed in cartons the minimums are 2 to 9, which is the number a school or catalogue buyer should compare.' },
      { q: 'Are these toys age-graded?', a: 'Where the supplier artwork prints an age, it is published on the product page. Where it is not printed, the page says nothing. For a purchase order, ask for the exact item number and destination country and the age marking is confirmed in writing.' },
      { q: 'Do educational toys need different certification?', a: 'Requirements depend on the destination market and on who is buying. Testing is issued per model and per market, so the only useful question is the item number plus the country.' },
      { q: 'Can a school order a small quantity?', a: 'The practical floor is the carton. A single-classroom order usually does not reach one, which is why small buyers normally go through a local distributor who can split a carton.' },
      { q: 'Which educational model is cheapest to ship?', a: 'By value per cubic metre it is the model with the smallest carton — the spread across this collection is roughly twenty times between best and worst. Check the value-density column on each model page.' },
    ],
  },

  'Water Guns': {
    sections: [
      {
        h2: 'How the fifteen models actually differ',
        paras: [
          'The differences that matter to a buyer are tank capacity, firing mechanism and whether the unit also blows bubbles. The range covers fire-breathing and mist-nozzle automatics, drum-magazine versions for longer continuous fire, Gatling-style multi-barrel units, an AK47-profile electric blaster, the Ice Burst series, and 2-in-1 water-and-bubble combos that let one SKU cover two retail categories.',
          'None of that is visible in a unit price. A larger tank and a multi-barrel head cost more to make; a 2-in-1 combo sells into two aisles. Read the model pages for what each one is before you compare prices.',
        ],
      },
      {
        h2: 'Same price, different carton',
        paras: [
          'Three models in this collection sit at the same unit price. On a price list they are interchangeable; on a container they are not, because their cartons hold different numbers of pieces in different volumes. The space cost per piece more than doubles between the best and worst of the three, and on a container it is the space that decides your margin.',
          'This is the most common mistake in summer ranges: buyers sort by unit price and pick three models that look identical on the order sheet, then discover the freight per piece is not identical at all.',
        ],
      },
      {
        h2: 'Timing is the constraint, not price',
        paras: [
          'Summer orders are placed early and shipped in a narrow window. Production averages twenty days from order confirmation, and the sea leg is usually the longer half of the journey. Work backwards from your shelf date: subtract the sea leg, subtract customs, subtract twenty days of production, and order by the date you are left with.',
          'Battery format and charging method differ between models and are not interchangeable across the range. Confirm both for the exact item number before committing to a mixed pallet.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the MOQ for water guns?', a: 'Between 60 and 240 pieces depending on the model, set by the carton. Expressed in cartons the minimums are 1 to 10, which is the figure to use when planning storage or a container.' },
      { q: 'Why do some water guns cost the same but ship differently?', a: 'Because price reflects the product and the carton reflects the packaging. Three models share a unit price but hold different pieces per carton in different CBM, so the space cost per piece — and the freight per piece — is not the same.' },
      { q: 'Can I mix water guns with bubble machines in one container?', a: 'Yes. All collections load from Shantou or Shenzhen, and mixing is normal on a first order. Add the CBM of every carton and compare the total against the container.' },
      { q: 'When should I place a summer water gun order?', a: 'Work backwards from your shelf date. Production averages twenty days and the sea leg is usually longer, so most northern-hemisphere buyers need to order in the first quarter for a June shelf date.' },
      { q: 'Are batteries included with water guns?', a: 'The product page states the battery policy for each model. Dry-cell batteries are never included with shipments; where a model uses a lithium pack it is installed in the unit. Confirm per item number before ordering.' },
    ],
  },
};
