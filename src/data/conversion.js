// Every prompt below uses an existing product feature or publicly advertised offering.
export const conversion = {
  'terminal-ops': {
    demoHint: 'Try covering an open route, reviewing yesterday’s service, and switching to the driver view.',
    steps: [
      ['Cover a route', 'Open Schedule, tap a route, and compare the available driver choices.'],
      ['Review service', 'Look at the service dashboard and find a driver who needs a follow-up.'],
      ['Switch to Driver', 'See the weekly lineup, service score, safety information and requests from a driver’s point of view.'],
    ],
    faqs: [
      ['Who is Terminal Ops for?', 'Delivery contractors and route operators who manage drivers, routes, complaints, service results and vehicle checks.'],
      ['Can my drivers use it from a phone?', 'Yes. The driver view is designed around their schedule, service, safety, handbook and requests.'],
      ['Is this a FedEx product?', 'No. Terminal Ops is independent and is not made or endorsed by FedEx.'],
    ],
  },
  'sales-desk': {
    demoHint: 'Try turning a shipper’s email into a quote, then review the follow-ups and lane history.',
    steps: [
      ['Open a quote', 'Explore how a pasted shipper email fills in the lane, weight and dates.'],
      ['Review the lane', 'Look at what was won, lost and paid before preparing a quote.'],
      ['Check the next call', 'Review the follow-ups and the office TV board to see the day’s activity.'],
    ],
    faqs: [
      ['Does it replace my TMS?', 'Sales Desk brings the sales workflow together. You keep your existing Tai, Truckstop and Outlook systems.'],
      ['Are the integrations available?', 'Pasting an email into Sales Desk and exporting to Excel work today. Direct Outlook, Tai and Truckstop connections are coming soon.'],
      ['Can you supply new shippers to call?', 'Yes. Researched sales leads and a tailored pitch are available separately and can be loaded into Sales Desk.'],
    ],
  },
  fitness: {
    demoHint: 'Try reviewing yesterday’s club results, missed visits, and training sales.',
    steps: [
      ['Review the club', 'Look at yesterday’s sign-ups, cancellations and training sales.'],
      ['Find a follow-up', 'Explore failed payments and members who stopped coming.'],
      ['Compare the pace', 'Review the month-end projection and club-level results.'],
    ],
    faqs: [
      ['Who is Fitness Ops for?', 'Gym owners, personal trainers and wellness studios.'],
      ['Is RECOMP available now?', 'RECOMP, the member training log, is still in development. Ask to see it on a walkthrough.'],
      ['Can I see results for more than one club?', 'Fitness Ops includes goals and results by club, area or region.'],
    ],
  },
  kitchen: {
    demoHint: 'See the live ordering website, then ask to see how the orders reach the kitchen.',
    steps: [
      ['See the menu', 'Visit The Chef By The Cooper to see how the customer-facing site presents the weekly menu.'],
      ['Plan the cooking', 'On a walkthrough, see how Eats groups orders and adds up quantities.'],
      ['Review delivery', 'Ask to see the delivery list, payments and weekly results.'],
    ],
    faqs: [
      ['Can customers order in English and Spanish?', 'Yes. The customer-facing site can present the menu and ordering in both languages.'],
      ['How do payments work?', 'Customers pay through Square, and the kitchen can see who still owes.'],
      ['Can I try the kitchen app?', 'The kitchen app is private. Request a walkthrough for a demonstration; the customer ordering website is public.'],
    ],
  },
};
export const bookUrl = (about) => `/contact?about=${encodeURIComponent(about)}`;
