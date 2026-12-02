
const lldLessons=[];
const lldTracks=[
 ['Foundations & design patterns','Learn where to put behavior and how to extend it.'],
 ['Interview problems','Turn requirements into objects, methods, and rules.'],
 ['Concurrency foundations','Protect shared state and coordinate threads.'],
 ['Advanced concurrent design','Define what stays atomic when several operations overlap.']
];
function lld(id,track,title,patterns,brief,steps,classes,edges,types,demo,result,question,imports='java.util.*') {
  const headers=imports.split(' ').filter(Boolean).map(name=>'import '+name+';').join('\n');
  const code=(headers?headers+'\n\n':'')+'public class Main {\n'+types.trimEnd()+'\n\n    public static void main(String[] args) throws Exception {\n'+demo.trimEnd()+'\n    }\n}\n';
  lldLessons.push({id,track,title,patterns,brief,steps,classes,edges,code,result,question});
}
const lldDoneKey='algoatlas-java-lld-v1';
function lldDone() {
  try { let items=JSON.parse(localStorage.getItem(lldDoneKey)||'[]');return new Set(Array.isArray(items)?items:[]); }
  catch { return new Set(); }
}
function lldHome() {
  const done=lldDone(),next=lldLessons.find(l=>!done.has(l.id));
  return '<div class="crumb"><a href="#home">AlgoAtlas</a></div><h1>Java Low-Level Design</h1>'+
  '<p class="lead">Start with small classes and interfaces. Work up to interview designs with shared state, locks, and worker threads.</p>'+
  '<p class="small">'+lldLessons.filter(l=>done.has(l.id)).length+' of '+lldLessons.length+' lessons completed</p>'+
  (next?'<p><a class="lld-start" href="#lld/'+next.id+'">'+(done.size?'Resume learning':'Start with '+esc(next.title))+'</a></p>':'')+
  lldTracks.map(([name,desc],i)=>'<section class="lld-track"><h2>'+esc(name)+'</h2><p>'+esc(desc)+'</p><div class="labgrid">'+
  lldLessons.filter(l=>l.track===i).map(l=>'<a class="lab-card" href="#lld/'+l.id+'"><strong>'+esc(l.title)+'</strong><span>'+esc(l.patterns.join(' · '))+'</span>'+
  (done.has(l.id)?'<span>✓ Completed</span>':'')+'</a>').join('')+'</div></section>').join('');
}
function lldDiagram(lesson) {
  const w=316,h=110,colGap=46,rowGap=66,left=24,top=12;
  const boxes=lesson.classes;
  const cols=Math.min(2,boxes.length),rows=Math.ceil(boxes.length/cols),width=left*2+cols*w+(cols-1)*colGap,height=top*2+rows*h+(rows-1)*rowGap;
  const position=i=>[left+(i%cols)*(w+colGap),top+Math.floor(i/cols)*(h+rowGap)];
  const relationName={implements:'implements',uses:'uses',owns:'owns'};
  const arrowEnd='lld-arrow';
  const lines=lesson.edges.map(([a,b,kind])=>{
    const from=boxes.findIndex(x=>x[0]===a),to=boxes.findIndex(x=>x[0]===b),[x,y]=position(from),[u,v]=position(to);
    if(y===v){
      const right=x<u,start=[right?x+w:x,y+54],end=[right?u:u+w,v+54];
      return '<path class="lld-edge '+kind+'" d="M'+start.join(' ')+' L'+end.join(' ')+'" marker-end="url(#'+arrowEnd+')"/>';
    }
    const down=y<v,n=from%cols===to%cols,shift=(from+to)%2?55:-55;
    const sx=x+w/2+(n?shift:0),sy=down?y+h:y,tx=u+w/2+(n?shift:0),ty=down?v:v+h,mid=(sy+ty)/2;
    return '<path class="lld-edge '+kind+'" d="M'+sx+' '+sy+' V'+mid+' H'+tx+' V'+ty+'" marker-end="url(#'+arrowEnd+')"/>';
  }).join('');
  const cards=boxes.map(([name,kind,...members],i)=>{
    const [x,y]=position(i);
    return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8"/>'+
    '<text x="'+(x+12)+'" y="'+(y+17)+'" class="lld-kind">'+esc(kind)+'</text><text class="lld-class" x="'+(x+12)+'" y="'+(y+38)+'">'+esc(name)+'</text>'+
    '<path class="lld-divider" d="M'+x+' '+(y+47)+' h'+w+'"/>'+
    members.map((m,k)=>'<text class="lld-member" x="'+(x+12)+'" y="'+(y+65+17*k)+'">'+esc(m)+'</text>').join('')+'</g>';
  }).join('');
  return '<figure class="lld-figure"><div class="lld-diagram"><svg role="img" aria-label="Class diagram for '+esc(lesson.title)+'" viewBox="0 0 '+width+' '+height+'">'+
    '<defs><marker id="'+arrowEnd+'" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path class="lld-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>'+
    lines+cards+'</svg></div><figcaption><ul>'+lesson.edges.map(([a,b,kind,why])=>'<li><strong>'+esc(a)+'</strong> '+relationName[kind]+' <strong>'+esc(b)+'</strong>'+ (why?' '+esc(why):'')+'</li>').join('')+'</ul></figcaption></figure>';
}
const lldTimelines={"race":[["Read the counter: 0","Read the counter: 0"],["Write 0 + 1","Write 0 + 1"],["Final value: 1","Both increments should give 2"]],"blocking-queue":[["Put 1 into the only slot","Has not taken 1 yet"],["Try to put 2 and wait","Take 1 and notify waiting threads"],["Wake up, recheck space, and put 2","Can now take 2"]],"semaphore":[["Take permit 1","Take permit 2"],["Do work","Do work. A third caller waits"],["Return permit 1","The waiting caller can start"]],"seat-booking":[["Lock the show and check A1, A2","Request A2, A3 and wait for the lock"],["Reserve A1, A2 and unlock","Acquire the lock and see A2 is taken"],["Reservation succeeds","Reject the whole request. A3 stays free"]],"transfers":[["Transfer A → B. Lock A first","Transfer B → A. Also try A first"],["Lock B, move funds, release both","Wait for A without holding B"],["Transfer finishes","Lock A then B, move funds"]],"executor":[["Worker runs job 1","Job 2 enters the one-slot queue"],["Job 1 is still working","Job 3 arrives and is rejected"],["Worker finishes job 1 and takes job 2","The queue has room again"]]};
function lldTimeline(id) {
  const rows=lldTimelines[id];
  if(!rows)return '';
  const headings=id==='blocking-queue'?['Producer','Consumer']:id==='executor'?['Worker','Submitting thread']:['Thread A','Thread B'];
  return '<h2>How the threads interleave</h2><div class="lld-table-wrap"><table class="lld-timeline"><thead><tr>'+headings.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+row.map(text=>'<td>'+esc(text)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function lldPage(id) {
  const i=lldLessons.findIndex(l=>l.id===id);
  if(i<0)return lldHome();
  const lesson=lldLessons[i],done=lldDone().has(id),prev=lldLessons[i-1],next=lldLessons[i+1];
  return '<div class="crumb"><a href="#lld">Java LLD</a> / '+esc(lldTracks[lesson.track][0])+'</div><h1>'+esc(lesson.title)+'</h1>'+
    '<p class="lead">'+esc(lesson.brief)+'</p><div class="tagline">'+lesson.patterns.map(s=>'<span class="pill worked">'+esc(s)+'</span>').join('')+'</div>'+
    '<h2>How to design it</h2><ol class="lld-steps">'+lesson.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>'+
    '<h2>Class diagram</h2>'+lldDiagram(lesson)+lldTimeline(id)+
    '<h2>Runnable Java</h2><p>Save as <code>Main.java</code> and run <code>javac Main.java</code> followed by <code>java Main</code>.</p>'+
    codeBlock(lesson.code,'Java 17 · Main.java')+'<details class="lld-output"><summary>Expected output</summary><pre>'+esc(lesson.result)+'</pre></details>'+
    '<div class="card"><h3>Try this in an interview</h3><p>'+esc(lesson.question)+'</p></div>'+
    '<button id="lldDone" aria-pressed="'+done+'">'+(done?'✓ Completed':'Mark complete')+'</button><p class="small" id="lldStatus" role="status"></p>'+
    '<div class="navfoot">'+(prev?'<a href="#lld/'+prev.id+'">Previous · '+esc(prev.title)+'</a>':'<a href="#lld">All lessons</a>')+
    (next?'<a href="#lld/'+next.id+'">Next · '+esc(next.title)+'</a>':'<a href="#lld">All lessons</a>')+'</div>';
}
function bindLld(id) {
  const button=$('lldDone');
  if(!button)return;
  button.onclick=()=>{
    const done=lldDone();
    if(done.has(id))done.delete(id);else done.add(id);
    try{
      localStorage.setItem(lldDoneKey,JSON.stringify([...done]));
      button.textContent=done.has(id)?'✓ Completed':'Mark complete';
      button.setAttribute('aria-pressed',String(done.has(id)));
      $('lldStatus').textContent=done.has(id)?'Lesson completed.':'Lesson marked incomplete.';
    }catch{ $('lldStatus').textContent='Progress could not be saved on this device.'; }
  };
}


lld('strategy',0,'Price a shopping cart',['Encapsulation','Strategy','Dependency injection'],
'Build a cart that can apply different discounts without changing how it stores items.',
['Start with one responsibility per type. Cart owns the running subtotal; Discount answers how much to charge.',
 'Pass the discount through the constructor. The cart calls the interface, so the caller can swap the rule without editing Cart.',
 'Use integer cents in the example and reject negative prices. A paid total must never go below zero.'],
[['Cart','class','- subtotal: int','- discount: Discount','+ total(): int'],['Discount','interface','+ apply(cents): int'],['FixedOff','class','- amount: int','+ apply(cents): int']],
[['Cart','Discount','uses','to calculate the final total.'],['FixedOff','Discount','implements','as a fixed reduction.']],
"    interface Discount { int apply(int cents); }\n    record FixedOff(int amount) implements Discount {\n        FixedOff { if (amount < 0) throw new IllegalArgumentException(); }\n        public int apply(int cents) { return Math.max(0, cents - amount); }\n    }\n    static final class Cart {\n        private final Discount discount;\n        private int subtotal;\n        Cart(Discount discount) { this.discount = Objects.requireNonNull(discount); }\n        void add(int cents) {\n            if (cents < 0) throw new IllegalArgumentException();\n            subtotal = Math.addExact(subtotal, cents);\n        }\n        int total() { return discount.apply(subtotal); }\n    }","        Cart cart = new Cart(new FixedOff(200));\n        cart.add(500);\n        cart.add(300);\n        System.out.println(cart.total());",'600','Add a percentage discount and a no-discount option. Which existing class needs to change?');

lld('factory-adapter',0,'Send notifications through different providers',['Simple Factory','Adapter','Interface segregation'],
'Give callers one send method even when the email provider has a different API.',
['Define the small interface the caller needs: send a message to a recipient.',
 'Wrap the existing email provider in an adapter that maps the call into the provider’s format.',
 'Keep the choice of implementation in a factory. The caller asks for a channel and receives the common interface.'],
[['NotifierFactory','class','+ create(channel): Notifier'],['Notifier','interface','+ send(recipient, text)'],['EmailAdapter','class','- client: EmailClient','+ send(recipient, text)'],['EmailClient','external API','+ deliver(request)']],
[['NotifierFactory','Notifier','uses','as its return type.'],['EmailAdapter','Notifier','implements','for email.'],['EmailAdapter','EmailClient','uses','to deliver a converted request.']],
"    enum Channel { EMAIL, SMS }\n    interface Notifier { void send(String recipient, String text); }\n    static final class EmailClient {\n        void deliver(String request) { System.out.println(\"Email \" + request); }\n    }\n    static final class EmailAdapter implements Notifier {\n        private final EmailClient client;\n        EmailAdapter(EmailClient client) { this.client = client; }\n        public void send(String recipient, String text) {\n            client.deliver(\"[\" + recipient + \"]: \" + text);\n        }\n    }\n    static final class NotifierFactory {\n        static Notifier create(Channel channel) {\n            return switch (channel) {\n                case EMAIL -> new EmailAdapter(new EmailClient());\n                case SMS -> (to, text) -> System.out.println(\"SMS [\" + to + \"]: \" + text);\n            };\n        }\n    }","        NotifierFactory.create(Channel.EMAIL).send(\"a@example.org\", \"Ready\");\n        NotifierFactory.create(Channel.SMS).send(\"5550100\", \"Ready\");",'Email [a@example.org]: Ready\nSMS [5550100]: Ready','Add a push provider. How would you let tests inject a fake client?','');

lld('decorator',0,'Compose coffee add-ons',['Decorator','Composition'],
'Let customers stack milk, caramel, or other extras without creating a new class for every combination.',
['Give the base drink and every add-on the same two methods: name and price.',
 'Wrap an existing drink inside an add-on. When asked for a price, get the wrapped price and add the extra charge.',
 'Stack wrappers at runtime. Every decorator can wrap another decorator because both satisfy Drink.'],
[['Drink','interface','+ name(): String','+ price(): int'],['Coffee','class','+ name(): String','+ price(): int'],['Extra','class','- drink: Drink','+ price(): int']],
[['Coffee','Drink','implements','as the base order.'],['Extra','Drink','implements','so another add-on can wrap it.']],
"    interface Drink { String name(); int price(); }\n    record Coffee() implements Drink {\n        public String name() { return \"Coffee\"; }\n        public int price() { return 150; }\n    }\n    record Extra(Drink drink, String label, int cents) implements Drink {\n        Extra {\n            Objects.requireNonNull(drink);\n            if (cents < 0) throw new IllegalArgumentException();\n        }\n        public String name() { return drink.name() + \" + \" + label; }\n        public int price() { return Math.addExact(drink.price(), cents); }\n    }","        Drink order = new Extra(new Extra(new Coffee(), \"milk\", 25), \"caramel\", 50);\n        System.out.println(order.name() + \" = \" + order.price());",'Coffee + milk + caramel = 225','Add an add-on that changes the description while leaving the price unchanged.');

lld('observer',0,'Publish order updates',['Observer','Events','Snapshot iteration'],
'When an order ships, notify several listeners without making the order depend on any particular listener.',
['Give listeners a callback and let the publisher manage subscriptions.',
 'Take a copy of the listener list before publishing. A listener can unsubscribe from future events during its callback.',
 'Decide what happens when a listener throws. This synchronous example propagates the exception to the caller.'],
[['OrderFeed','class','- listeners: List<Listener>','+ subscribe(listener)','+ publish(event)'],['Listener','interface','+ onEvent(event)'],['OrderEvent','record','orderId: String','status: String']],
[['OrderFeed','Listener','uses','to deliver each event.'],['Listener','OrderEvent','uses','as its callback input.']],
"    record OrderEvent(String orderId, String status) {}\n    interface Listener { void onEvent(OrderEvent event); }\n    static final class OrderFeed {\n        private final List<Listener> listeners = new ArrayList<>();\n        void subscribe(Listener listener) { listeners.add(Objects.requireNonNull(listener)); }\n        void unsubscribe(Listener listener) { listeners.remove(listener); }\n        void publish(OrderEvent event) {\n            for (Listener listener : List.copyOf(listeners)) listener.onEvent(event);\n        }\n    }","        OrderFeed feed = new OrderFeed();\n        feed.subscribe(e -> System.out.println(\"Email: \" + e.orderId() + \" \" + e.status()));\n        feed.subscribe(e -> System.out.println(\"Audit: \" + e.status()));\n        feed.publish(new OrderEvent(\"A7\", \"SHIPPED\"));",'Email: A7 SHIPPED\nAudit: SHIPPED','How would you isolate failed listeners and preserve event order if delivery uses worker threads?');


lld('builder',0,'Build immutable search settings',['Builder','Immutability','Validation'],
'Create search settings with optional tags and a result limit.',
['Make a builder collect options with sensible defaults. Each setter returns the builder so calls can be chained.',
 'Validate the final configuration in build. Copy collections when the finished object is created.',
 'Keep the request fields immutable. The caller can reuse the builder without changing a request it already built.'],
[['SearchOptions','record','query: String','tags: List<String>','limit: int'],['Builder','class','+ tag(value): Builder','+ limit(value): Builder','+ build(): SearchOptions']],
[['Builder','SearchOptions','uses','as the immutable result of build().']],
"    record SearchOptions(String query, List<String> tags, int limit) {\n        SearchOptions {\n            query = Objects.requireNonNull(query).trim();\n            if (query.isEmpty() || limit < 1 || limit > 100)\n                throw new IllegalArgumentException(\"Invalid query or result limit\");\n            tags = List.copyOf(tags);\n        }\n    }\n    static final class Builder {\n        private final String query;\n        private final List<String> tags = new ArrayList<>();\n        private int limit = 10;\n        Builder(String query) { this.query = query; }\n        Builder tag(String value) { tags.add(Objects.requireNonNull(value)); return this; }\n        Builder limit(int value) { limit = value; return this; }\n        SearchOptions build() { return new SearchOptions(query, tags, limit); }\n    }","        Builder builder = new Builder(\"locks\").tag(\"java\").limit(20);\n        SearchOptions first = builder.build();\n        SearchOptions second = builder.tag(\"threads\").build();\n        System.out.println(first.tags());\n        System.out.println(second.tags());",'[java]\n[java, threads]','Add a sort field with a default value. Which validation belongs in the final request type?');


lld('parking',1,'Design a parking lot',['Object modeling','Strategy reuse','Ticket lifecycle'],
'Park cars and bikes in compatible spots, issue a ticket, and free the spot when the vehicle leaves.',
['Separate Spot, Ticket, and ParkingLot. A ticket identifies one stay; the lot owns spot availability.',
 'Have a SpotPolicy choose a free compatible spot. The default policy uses the first fit.',
 'Accept only a live ticket on exit. Removing it and freeing its spot are one state change. This first version runs on one thread.'],
[['ParkingLot','class','- active: Map<Integer, Ticket>','+ park(kind): Optional<Ticket>','+ leave(ticketId): boolean'],['SpotPolicy','interface','+ choose(spots, kind): Spot'],['Spot','class','- occupied: boolean','+ fits(kind): boolean'],['Ticket','record','id: int','spot: Spot']],
[['ParkingLot','SpotPolicy','uses','to select a spot.'],['ParkingLot','Spot','owns','and updates occupancy.'],['Ticket','Spot','uses','to identify what to release.']],
"    enum Kind { BIKE, CAR }\n    static final class Spot {\n        private final Kind kind;\n        private boolean occupied;\n        Spot(Kind kind) { this.kind = kind; }\n        boolean fits(Kind request) { return !occupied && kind == request; }\n    }\n    interface SpotPolicy { Spot choose(List<Spot> spots, Kind kind); }\n    record Ticket(int id, Spot spot) {}\n    static final class ParkingLot {\n        private final List<Spot> spots;\n        private final SpotPolicy policy;\n        private final Map<Integer, Ticket> active = new HashMap<>();\n        private int nextId;\n        ParkingLot(List<Kind> spotKinds, SpotPolicy policy) {\n            this.spots = spotKinds.stream().map(Spot::new).toList();\n            this.policy = policy;\n        }\n        Optional<Ticket> park(Kind kind) {\n            Spot spot = policy.choose(spots, kind);\n            if (spot == null) return Optional.empty();\n            spot.occupied = true;\n            Ticket ticket = new Ticket(++nextId, spot);\n            active.put(ticket.id(), ticket);\n            return Optional.of(ticket);\n        }\n        boolean leave(int ticketId) {\n            Ticket ticket = active.remove(ticketId);\n            if (ticket == null) return false;\n            ticket.spot().occupied = false;\n            return true;\n        }\n    }","        SpotPolicy firstFit = (spots, kind) -> spots.stream()\n                .filter(spot -> spot.fits(kind)).findFirst().orElse(null);\n        ParkingLot lot = new ParkingLot(List.of(Kind.CAR, Kind.BIKE), firstFit);\n        Ticket ticket = lot.park(Kind.CAR).orElseThrow();\n        System.out.println(\"Second car admitted: \" + lot.park(Kind.CAR).isPresent());\n        lot.leave(ticket.id());\n        System.out.println(\"Spot reused: \" + lot.park(Kind.CAR).isPresent());\n        System.out.println(\"Old ticket accepted: \" + lot.leave(ticket.id()));",'Second car admitted: false\nSpot reused: true\nOld ticket accepted: false','Add billing at exit using the same Strategy idea as the cart lesson. Which object needs the entry time?');

lld('vending',1,'Design a vending machine',['State modeling','Inventory invariant','Atomic business action'],
'Select a product, insert credit, and either buy the product or cancel for a refund.',
['Model Idle and Selected as explicit states. List the valid actions in each state before coding.',
 'Check stock when selecting and verify credit before dispensing. A failed purchase leaves the selection and credit intact.',
 'On success, decrement stock, return change, and reset. Cancellation resets the same fields without decrementing stock.'],
[['VendingMachine','class','- state: State','+ select(code)','+ buy(): int'],['State','enum','IDLE','SELECTED'],['Slot','class','- price: int','- stock: int']],
[['VendingMachine','State','uses','to validate each action.'],['VendingMachine','Slot','owns','its inventory entries.']],
"    enum State { IDLE, SELECTED }\n    static final class Slot {\n        final int price;\n        int stock;\n        Slot(int price, int stock) { this.price = price; this.stock = stock; }\n    }\n    static final class VendingMachine {\n        private final Map<String, Slot> slots = Map.of(\"A1\", new Slot(125, 1));\n        private State state = State.IDLE;\n        private Slot selected;\n        private int credit;\n        boolean select(String code) {\n            if (state != State.IDLE) return false;\n            Slot slot = slots.get(code);\n            if (slot == null || slot.stock == 0) return false;\n            selected = slot;\n            state = State.SELECTED;\n            return true;\n        }\n        void insert(int cents) {\n            if (state != State.SELECTED || cents <= 0) throw new IllegalStateException();\n            credit = Math.addExact(credit, cents);\n        }\n        int buy() {\n            if (state != State.SELECTED || credit < selected.price)\n                throw new IllegalStateException(\"Insufficient credit or no selection\");\n            selected.stock--;\n            return reset(credit - selected.price);\n        }\n        int cancel() { return reset(credit); }\n        private int reset(int refund) {\n            credit = 0;\n            selected = null;\n            state = State.IDLE;\n            return refund;\n        }\n    }","        VendingMachine machine = new VendingMachine();\n        machine.select(\"A1\");\n        machine.insert(100);\n        try { machine.buy(); } catch (IllegalStateException e) {\n            System.out.println(\"Add more credit\");\n        }\n        machine.insert(50);\n        System.out.println(\"Change: \" + machine.buy());\n        System.out.println(\"Can select again: \" + machine.select(\"A1\"));",'Add more credit\nChange: 25\nCan select again: false','Extend the enum-based machine with an out-of-service state. At what point would separate State classes make the design clearer?');

lld('undo',1,'Design an editor with undo',['Command','LIFO history','Reversible operations'],
'Save user edits as commands so an editor can undo the most recent successful action.',
['Put execution and its inverse together in one command. The editor only orders commands.',
 'Record enough information to reverse the action. Appending text can be undone by restoring the earlier length.',
 'Push each successful edit onto a stack. Undo pops the newest entry before applying its inverse. Create a fresh command object for each edit.'],
[['Editor','class','- history: Deque<Command>','+ apply(command)','+ undo()'],['Command','interface','+ execute(document)','+ undo(document)'],['Append','class','- originalLength: int','+ undo(document)']],
[['Editor','Command','owns','a stack of performed actions.'],['Append','Command','implements','with its own undo state.']],
"    interface Command {\n        void execute(StringBuilder document);\n        void undo(StringBuilder document);\n    }\n    static final class Append implements Command {\n        private final String text;\n        private int originalLength;\n        Append(String text) { this.text = text; }\n        public void execute(StringBuilder document) {\n            originalLength = document.length();\n            document.append(text);\n        }\n        public void undo(StringBuilder document) { document.setLength(originalLength); }\n    }\n    static final class Editor {\n        private final StringBuilder document = new StringBuilder();\n        private final Deque<Command> history = new ArrayDeque<>();\n        void apply(Command command) {\n            command.execute(document);\n            history.push(command);\n        }\n        void undo() {\n            if (!history.isEmpty()) history.pop().undo(document);\n        }\n        String text() { return document.toString(); }\n    }","        Editor editor = new Editor();\n        editor.apply(new Append(\"hello\"));\n        editor.apply(new Append(\" world\"));\n        System.out.println(editor.text());\n        editor.undo();\n        System.out.println(editor.text());",'hello world\nhello','Add redo. When a new command is executed after an undo, what should happen to the redo history?');

lld('elevator',1,'Design a single-car elevator',['State machine','Scheduling policy','Ordered pending requests'],
'Service requested floors by continuing in the current direction while work remains there.',
['Separate Elevator state from the dispatch policy. The car stores current floor and requested stops; LOOK selects the next stop.',
 'Keep requests sorted. Use the nearest higher or lower stop in the current direction, reversing only when that side is empty.',
 'Each tick in this example moves to the next stop. A physical simulation would also model travel, door state, and floor limits.'],
[['Elevator','class','- pending: NavigableSet<Integer>','- current: int','+ tick(): OptionalInt'],['DispatchPolicy','interface','+ next(floor, direction, pending)'],['LookPolicy','class','+ next(...): Integer']],
[['Elevator','DispatchPolicy','uses','to select the next stop.'],['LookPolicy','DispatchPolicy','implements','a direction-aware sweep.']],
"    enum Direction { UP, DOWN }\n    interface DispatchPolicy {\n        Integer next(int floor, Direction direction, NavigableSet<Integer> stops);\n    }\n    static final class LookPolicy implements DispatchPolicy {\n        public Integer next(int floor, Direction direction, NavigableSet<Integer> stops) {\n            if (stops.contains(floor)) return floor;\n            Integer preferred = direction == Direction.UP ? stops.higher(floor) : stops.lower(floor);\n            return preferred != null ? preferred\n                    : direction == Direction.UP ? stops.lower(floor) : stops.higher(floor);\n        }\n    }\n    static final class Elevator {\n        private final NavigableSet<Integer> pending = new TreeSet<>();\n        private final DispatchPolicy policy;\n        private int current;\n        private Direction direction = Direction.UP;\n        Elevator(int floor, DispatchPolicy policy) { current = floor; this.policy = policy; }\n        void request(int floor) { pending.add(floor); }\n        OptionalInt tick() {\n            Integer next = policy.next(current, direction, pending);\n            if (next == null) return OptionalInt.empty();\n            if (next != current) direction = next > current ? Direction.UP : Direction.DOWN;\n            current = next;\n            pending.remove(next);\n            return OptionalInt.of(current);\n        }\n    }","        Elevator car = new Elevator(3, new LookPolicy());\n        for (int floor : List.of(1, 6, 5)) car.request(floor);\n        for (OptionalInt stop = car.tick(); stop.isPresent(); stop = car.tick())\n            System.out.println(\"Stop \" + stop.getAsInt());",'Stop 5\nStop 6\nStop 1','Add a dispatcher that chooses among three cars. What information can it ask each car for without controlling its internal state?');


lld('race',2,'Fix a lost update on a shared counter',['Race condition','synchronized','Happens-before'],
'Two workers increment one counter. See how a read followed by a write can lose an increment.',
['Break increment into read, add, and write. Two workers can read the same old value before either writes.',
 'Keep the entire read-modify-write inside one synchronized method. The snapshot uses the same lock.',
 'The barrier in the demo deliberately reproduces the bug. In the safe version, both callers use a shared counter instance.'],
[['SafeCounter','class','- value: int','+ addOne()','+ value(): int'],['ExecutorService','JDK interface','+ submit(task): Future'],['CyclicBarrier','JDK class','+ await()']],
[['ExecutorService','SafeCounter','uses','through submitted increment tasks.'],['ExecutorService','CyclicBarrier','uses','in the submitted race demonstration.']],
"    static final class SafeCounter {\n        private int value;\n        synchronized void addOne() { value++; }\n        synchronized int value() { return value; }\n    }","        ExecutorService workers = Executors.newFixedThreadPool(2);\n        try {\n            int[] unsafe = {0};\n            CyclicBarrier bothRead = new CyclicBarrier(2);\n            Callable<Void> lostUpdate = () -> {\n                int before = unsafe[0];\n                bothRead.await();\n                unsafe[0] = before + 1;\n                return null;\n            };\n            Future<Void> first = workers.submit(lostUpdate);\n            Future<Void> second = workers.submit(lostUpdate);\n            first.get();\n            second.get();\n            System.out.println(\"Racy total: \" + unsafe[0]);\n\n            SafeCounter safe = new SafeCounter();\n            Future<?> a = workers.submit(safe::addOne);\n            Future<?> b = workers.submit(safe::addOne);\n            a.get();\n            b.get();\n            System.out.println(\"Synchronized total: \" + safe.value());\n        } finally {\n            workers.shutdownNow();\n        }",'Racy total: 1\nSynchronized total: 2','Would making the unsafe counter volatile fix the lost update? What would change if you used AtomicInteger.incrementAndGet()?','java.util.concurrent.*');

lld('blocking-queue',2,'Build a bounded blocking queue',['Producer–consumer','Monitor lock','wait and notifyAll'],
'Let a producer wait when the queue is full and a consumer wait when it is empty. Close the queue so workers can stop after draining it.',
['Keep the buffer and closed flag under one monitor. Check the queue condition before each wait.',
 'Use while, because a woken thread must recheck the condition after taking back the lock.',
 'Signal after adding, taking, or closing. Once closed, reject new puts but allow any stored items to drain.'],
[['BoundedQueue<T>','class','- closed: boolean','+ put(item)','+ take(): Optional<T>'],['Deque<T>','JDK interface','+ addLast(item)','+ removeFirst()'],['ExecutorService','JDK interface','+ submit(task): Future']],
[['BoundedQueue<T>','Deque<T>','owns','its private buffer.'],['ExecutorService','BoundedQueue<T>','uses','in the producer task.']],
"    static final class BoundedQueue<T> {\n        private final Deque<T> items = new ArrayDeque<>();\n        private final int capacity;\n        private boolean closed;\n        BoundedQueue(int capacity) {\n            if (capacity <= 0) throw new IllegalArgumentException();\n            this.capacity = capacity;\n        }\n        synchronized void put(T item) throws InterruptedException {\n            Objects.requireNonNull(item);\n            while (items.size() == capacity && !closed) wait();\n            if (closed) throw new IllegalStateException(\"Queue closed\");\n            items.addLast(item);\n            notifyAll();\n        }\n        synchronized Optional<T> take() throws InterruptedException {\n            while (items.isEmpty() && !closed) wait();\n            if (items.isEmpty()) return Optional.empty();\n            T item = items.removeFirst();\n            notifyAll();\n            return Optional.of(item);\n        }\n        synchronized void close() { closed = true; notifyAll(); }\n    }","        BoundedQueue<Integer> queue = new BoundedQueue<>(1);\n        ExecutorService worker = Executors.newSingleThreadExecutor();\n        try {\n            Future<Void> producer = worker.submit(() -> {\n                try {\n                    for (int i = 1; i <= 3; i++) queue.put(i);\n                    return null;\n                } finally {\n                    queue.close();\n                }\n            });\n            Optional<Integer> item;\n            while ((item = queue.take()).isPresent()) System.out.println(item.get());\n            producer.get();\n            System.out.println(\"Drained\");\n        } finally {\n            worker.shutdownNow();\n        }",'1\n2\n3\nDrained','Rewrite the queue with ReentrantLock and two Conditions. Which waiters should a successful put signal?','java.util.* java.util.concurrent.*');

lld('semaphore',2,'Limit concurrent work with permits',['Semaphore','Bounded concurrency','Resource cleanup'],
'Run several jobs on a thread pool while allowing only two jobs at a time to use one shared resource.',
['Give the resource a Semaphore with two permits. The thread pool can still have more than two threads.',
 'Each caller acquires before doing work. Put release in finally after a successful acquire so even failed work returns its permit.',
 'Keep permit lifetime tied to actual resource use. If you also need to limit waiting requests, bound the submission queue separately.'],
[['PermitGate','class','- permits: Semaphore','+ run(task): T'],['Semaphore','JDK class','+ acquire()','+ release()'],['Callable<T>','JDK interface','+ call(): T']],
[['PermitGate','Semaphore','owns','the available permit count.'],['PermitGate','Callable<T>','uses','to invoke admitted work.']],
"    static final class PermitGate {\n        private final Semaphore permits;\n        PermitGate(int limit) {\n            if (limit <= 0) throw new IllegalArgumentException();\n            permits = new Semaphore(limit);\n        }\n        <T> T run(Callable<T> task) throws Exception {\n            permits.acquire();\n            try { return task.call(); }\n            finally { permits.release(); }\n        }\n    }","        ExecutorService workers = Executors.newFixedThreadPool(4);\n        PermitGate gate = new PermitGate(2);\n        AtomicInteger active = new AtomicInteger(), peak = new AtomicInteger();\n        CyclicBarrier firstPair = new CyclicBarrier(2);\n        List<Future<Integer>> results = new ArrayList<>();\n        try {\n            for (int value = 1; value <= 4; value++) {\n                final int id = value;\n                results.add(workers.submit(() -> gate.run(() -> {\n                    int count = active.incrementAndGet();\n                    peak.accumulateAndGet(count, Math::max);\n                    try {\n                        firstPair.await(); // Make the demo exercise both permits.\n                        return id * id;\n                    } finally {\n                        active.decrementAndGet();\n                    }\n                })));\n            }\n            int sum = 0;\n            for (Future<Integer> result : results) sum += result.get();\n            System.out.println(\"Peak active: \" + peak.get());\n            System.out.println(\"Sum: \" + sum);\n        } finally {\n            workers.shutdownNow();\n        }",'Peak active: 2\nSum: 30','What happens if a task calls acquire while it already holds a permit? How is a semaphore different from a lock?','java.util.* java.util.concurrent.* java.util.concurrent.atomic.AtomicInteger');


lld('lru-cache',3,'Design a thread-safe LRU cache',['ReentrantLock','Access-order map','Read that mutates'],
'Keep the most recently used entries and evict the least recently used one when capacity is exceeded.',
['Store key-to-value lookups and access order together in LinkedHashMap.',
 'Keep get and put under the same lock. A successful get moves the key to the most-recent position, so even a lookup modifies state.',
 'Evict the first key inside the lock and release it in finally. An Optional makes a missing key explicit.'],
[['Lru<K,V>','class','- entries: LinkedHashMap<K,V>','+ get(key): Optional<V>','+ put(key, value)'],['LinkedHashMap<K,V>','JDK class','+ get(key): V','+ put(key, value)'],['ReentrantLock','JDK class','+ lock()','+ unlock()']],
[['Lru<K,V>','LinkedHashMap<K,V>','owns','an access-ordered map.'],['Lru<K,V>','ReentrantLock','owns','the lock for order and eviction.']],
"    static final class Lru<K,V> {\n        private final LinkedHashMap<K,V> entries = new LinkedHashMap<>(16, 0.75f, true);\n        private final ReentrantLock lock = new ReentrantLock();\n        private final int capacity;\n        Lru(int capacity) {\n            if (capacity < 1) throw new IllegalArgumentException();\n            this.capacity = capacity;\n        }\n        Optional<V> get(K key) {\n            lock.lock();\n            try { return Optional.ofNullable(entries.get(key)); }\n            finally { lock.unlock(); }\n        }\n        void put(K key, V value) {\n            Objects.requireNonNull(key);\n            Objects.requireNonNull(value);\n            lock.lock();\n            try {\n                entries.put(key, value);\n                if (entries.size() > capacity) {\n                    Iterator<K> keys = entries.keySet().iterator();\n                    keys.next();\n                    keys.remove();\n                }\n            } finally { lock.unlock(); }\n        }\n    }","        Lru<Integer,String> cache = new Lru<>(2);\n        cache.put(1, \"A\");\n        cache.put(2, \"B\");\n        cache.get(1);\n        cache.put(3, \"C\");\n        System.out.println(\"Oldest key evicted: \" + cache.get(2).isEmpty());\n        System.out.println(\"Recently used: \" + cache.get(1).orElseThrow());",'Oldest key evicted: true\nRecently used: A','How would you implement expiration? Can a cache loader perform slow I/O while the map lock is held?','java.util.* java.util.concurrent.locks.ReentrantLock');

lld('seat-booking',3,'Reserve a group of seats together',['Transactional invariant','Fine-grained locking','All-or-nothing reservation'],
'Reserve several seats in one operation. Two users racing for an overlapping group should never share a seat.',
['Give each show its own lock. Holds for different shows can proceed independently.',
 'Convert the request to a set, then check that every requested seat exists and is free under the lock.',
 'Update all seats only after the entire check passes. This example covers reservations inside one process. A multi-server version needs a shared transaction or equivalent atomic check.'],
[['Show','class','- free: Set<String>','+ reserve(seats): boolean','+ available(): Set<String>'],['ReentrantLock','JDK class','+ lock()','+ unlock()'],['Set<String>','JDK interface','+ containsAll(seats)','+ removeAll(seats)']],
[['Show','ReentrantLock','owns','the reservation lock.'],['Show','Set<String>','owns','the inventory of available seats.']],
"    static final class Show {\n        private final Set<String> free;\n        private final ReentrantLock lock = new ReentrantLock();\n        Show(Set<String> seats) { free = new HashSet<>(seats); }\n        boolean reserve(Collection<String> seats) {\n            Set<String> requested = new HashSet<>(seats);\n            if (requested.isEmpty() || requested.size() != seats.size()) return false;\n            lock.lock();\n            try {\n                if (!free.containsAll(requested)) return false;\n                free.removeAll(requested);\n                return true;\n            } finally { lock.unlock(); }\n        }\n        Set<String> available() {\n            lock.lock();\n            try { return Set.copyOf(free); }\n            finally { lock.unlock(); }\n        }\n    }","        Show show = new Show(Set.of(\"A1\", \"A2\", \"A3\"));\n        ExecutorService workers = Executors.newFixedThreadPool(2);\n        try {\n            CyclicBarrier start = new CyclicBarrier(2);\n            Future<Boolean> left = workers.submit(() -> {\n                start.await(); return show.reserve(List.of(\"A1\", \"A2\"));\n            });\n            Future<Boolean> right = workers.submit(() -> {\n                start.await(); return show.reserve(List.of(\"A2\", \"A3\"));\n            });\n            int winners = (left.get() ? 1 : 0) + (right.get() ? 1 : 0);\n            System.out.println(\"Winning requests: \" + winners);\n            System.out.println(\"Seats still free: \" + show.available().size());\n        } finally { workers.shutdownNow(); }",'Winning requests: 1\nSeats still free: 1','Add temporary holds with expiry. What should happen if a payment callback arrives just as its hold expires?','java.util.* java.util.concurrent.* java.util.concurrent.locks.ReentrantLock');

lld('transfers',3,'Transfer money without deadlock',['Lock ordering','Two-object invariant','Deadlock prevention'],
'Move an integer amount between two accounts while two threads may transfer in opposite directions.',
['A transfer needs to read and modify two accounts together. Keep both locks until both balances are updated.',
 'Assign each account a unique immutable ordering ID. Always lock the lower ID first, even when it is the receiving account.',
 'Validate both resulting balances before changing either account. Apply the debit and credit while both locks are held.'],
[['Transfer','class','+ move(from, to, cents): boolean'],['Account','class','- id: long','- balance: long','+ balance(): long'],['AtomicLong','JDK class','+ getAndIncrement(): long']],
[['Transfer','Account','uses','two account monitors in ID order.'],['Account','AtomicLong','uses','to give each instance a unique lock-order ID.']],
"    static final class Account {\n        private static final AtomicLong IDS = new AtomicLong();\n        private final long id = IDS.getAndIncrement();\n        private long balance;\n        Account(long cents) {\n            if (cents < 0) throw new IllegalArgumentException();\n            balance = cents;\n        }\n        synchronized long balance() { return balance; }\n    }\n    static final class Transfer {\n        static boolean move(Account from, Account to, long cents) {\n            if (cents <= 0 || from == to) throw new IllegalArgumentException();\n            Account first = from.id < to.id ? from : to;\n            Account second = first == from ? to : from;\n            synchronized (first) {\n                synchronized (second) {\n                    if (from.balance < cents) return false;\n                    long credit = Math.addExact(to.balance, cents);\n                    from.balance -= cents;\n                    to.balance = credit;\n                    return true;\n                }\n            }\n        }\n    }","        Account a = new Account(100), b = new Account(100);\n        ExecutorService workers = Executors.newFixedThreadPool(2);\n        try {\n            Future<Boolean> first = workers.submit(() -> Transfer.move(a, b, 25));\n            Future<Boolean> second = workers.submit(() -> Transfer.move(b, a, 10));\n            System.out.println(\"Both succeeded: \" + (first.get() & second.get()));\n            System.out.println(\"Balances: \" + a.balance() + \", \" + b.balance());\n        } finally { workers.shutdownNow(); }",'Both succeeded: true\nBalances: 85, 115','Draw the deadlock if each thread locks its source first. Would two independent balance() calls give an atomic total while transfers run?','java.util.concurrent.* java.util.concurrent.atomic.AtomicLong');

lld('executor',3,'Design a bounded job executor',['Thread pool','Backpressure','Graceful shutdown'],
'Accept background jobs without allowing an unlimited waiting queue to consume memory.',
['Choose separate limits for active workers and queued jobs. A full queue plus busy workers must trigger an explicit overload policy.',
 'Use AbortPolicy so submit tells the caller immediately when capacity is exhausted. The caller can retry, drop the request, or report busy.',
 'Shutdown stops new submissions and drains accepted work. If a worker exceeds the deadline, interrupt active jobs and cancel queued futures. Jobs must cooperate with interruption.'],
[['JobRunner','class','- pool: ThreadPoolExecutor','+ submit(task): Future<T>','+ close()'],['ThreadPoolExecutor','JDK class','+ submit(task): Future','+ shutdown()','+ shutdownNow()'],['ArrayBlockingQueue','JDK class','+ offer(task): boolean']],
[['JobRunner','ThreadPoolExecutor','owns','the worker pool and its lifecycle.'],['ThreadPoolExecutor','ArrayBlockingQueue','owns','the capacity limit for waiting work.']],
"    static final class JobRunner implements AutoCloseable {\n        private final ThreadPoolExecutor pool;\n        JobRunner(int workers, int backlog) {\n            pool = new ThreadPoolExecutor(workers, workers, 0, TimeUnit.SECONDS,\n                    new ArrayBlockingQueue<>(backlog), new ThreadPoolExecutor.AbortPolicy());\n        }\n        <T> Future<T> submit(Callable<T> task) { return pool.submit(task); }\n        public void close() {\n            pool.shutdown();\n            try {\n                if (!pool.awaitTermination(2, TimeUnit.SECONDS)) stopNow();\n            } catch (InterruptedException e) {\n                stopNow();\n                Thread.currentThread().interrupt();\n            }\n        }\n        private void stopNow() {\n            for (Runnable pending : pool.shutdownNow())\n                if (pending instanceof Future<?> future) future.cancel(false);\n        }\n    }","        CountDownLatch release = new CountDownLatch(1);\n        try (JobRunner runner = new JobRunner(1, 1)) {\n            Future<Integer> working = runner.submit(() -> { release.await(); return 20; });\n            Future<Integer> waiting = runner.submit(() -> 22);\n            try {\n                runner.submit(() -> 99);\n            } catch (RejectedExecutionException e) {\n                System.out.println(\"Third request rejected\");\n            } finally {\n                release.countDown();\n            }\n            System.out.println(\"Completed total: \" + (working.get() + waiting.get()));\n        }",'Third request rejected\nCompleted total: 42','When could CallerRunsPolicy help? What can go wrong if the caller is a web server thread or already holds a lock?','java.util.concurrent.*');

lld('rate-limit',3,'Design a thread-safe token bucket',['Rate limiting','Monotonic clock','Injected time for tests'],
'Allow short bursts up to bucket capacity and refill tokens gradually so the average request rate stays bounded.',
['Track how many tokens remain and when they were last refilled. Inject a monotonic time source for repeatable tests.',
 'On each request, refill from elapsed time and cap the total at capacity. Reject the request if fewer than one token is available.',
 'Put refill and consume in one synchronized operation. Two simultaneous requests must never consume the same last token.'],
[['TokenBucket','class','- tokens: double','- last: long','+ tryTake(): boolean'],['LongSupplier','JDK interface','+ getAsLong(): long'],['AtomicLong','JDK class','+ get(): long','+ addAndGet(delta): long']],
[['TokenBucket','LongSupplier','uses','for monotonic nanosecond readings.'],['TokenBucket','AtomicLong','uses','indirectly through the injected test clock.']],
"    static final class TokenBucket {\n        private final int capacity;\n        private final double refillPerSecond;\n        private final LongSupplier nanoTime;\n        private long last;\n        private double tokens;\n        TokenBucket(int capacity, double refillPerSecond, LongSupplier nanoTime) {\n            if (capacity < 1 || !Double.isFinite(refillPerSecond) || refillPerSecond <= 0)\n                throw new IllegalArgumentException();\n            this.capacity = capacity;\n            this.refillPerSecond = refillPerSecond;\n            this.nanoTime = nanoTime;\n            last = nanoTime.getAsLong();\n            tokens = capacity;\n        }\n        synchronized boolean tryTake() {\n            long now = nanoTime.getAsLong();\n            tokens = Math.min(capacity, tokens + (now - last) / 1e9 * refillPerSecond);\n            last = now;\n            if (tokens < 1.0) return false;\n            tokens -= 1.0;\n            return true;\n        }\n    }","        AtomicLong clock = new AtomicLong();\n        TokenBucket limiter = new TokenBucket(2, 2, clock::get);\n        System.out.println(limiter.tryTake() + \", \" + limiter.tryTake() + \", \" + limiter.tryTake());\n        clock.addAndGet(500_000_000);\n        System.out.println(\"After half a second: \" + limiter.tryTake());",'true, true, false\nAfter half a second: true','Extend the limiter to keep one bucket per client. How will you remove idle buckets without racing an active request?','java.util.concurrent.atomic.AtomicLong java.util.function.LongSupplier');
