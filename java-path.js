// Each state is the snapshot after the corresponding line or operation.
const javaPath = [
  {title:'Start writing Java', lessons:[
    ['main','Your first program','Where does a Java program begin?',`String name = "Mira";
System.out.println("Hello, " + name);`,'Hello, Mira',[
      ['Start','The launcher enters main. Its String[] parameter holds command-line arguments.','main(String[] args)'],
      ['Declare','String is the type. The variable name refers to the text Mira.','name → Mira'],
      ['Print','The + operator joins text. println writes the result and ends the line.','Hello, Mira']]],
    ['numbers','Types, operators and casts','What does Java print for seven divided by two?',`int total = 7;
double a = total / 2;
double b = (double) total / 2;
System.out.println(a + " " + b);`,'3.0 3.5',[
      ['Divide integers','Both operands of the first division are int. The fractional part is discarded.','7 / 2 = 3'],
      ['Assign','The integer 3 widens to double only after the division.','a = 3.0'],
      ['Cast first','The cast makes the second division floating-point. Use long for larger whole numbers and boolean for true or false.','b = 3.5']]],
    ['loops','Conditions, loops and arrays','Which numbers survive the condition?',`int[] values = {2, 5, 8};
int sum = 0;
for (int value : values) {
    if (value % 2 == 0) sum += value;
}
System.out.println(sum);`,'10',[
      ['Visit 2','The enhanced for loop reads each array element in order. Two has remainder zero.','value 2','sum 2'],
      ['Visit 5','Five is odd, so the if body is skipped.','value 5','sum 2'],
      ['Visit 8','The last addition makes ten. For index-based loops, use i < values.length. A while loop suits a condition with an unknown number of rounds.','value 8','sum 10']]],
    ['references','Methods and references','Which changes inside a method can the caller see?',`int[] scores = {3};
update(scores);
System.out.println(scores[0]);`,'4',[
      ['Call','Java copies the reference into the method parameter. Both variables point at the same array.','scores → A','items → A'],
      ['Mutate','Changing the first element changes array A itself.','A[0] = 4'],
      ['Reassign','The assignment to items changes only the local reference. The caller still reads A.','items → B','scores → A']],{members:`static void update(int[] items) {
    items[0]++;
    items = new int[]{99};
}`}],
    ['strings','String equality and StringBuilder','Can two strings hold the same text and compare differently?',`String a = "go";
String b = new StringBuilder().append("g").append("o").toString();
System.out.println((a == b) + " " + a.equals(b));`,'false true',[
      ['Build','StringBuilder accumulates characters in a mutable buffer.','g','o'],
      ['Compare references','The literal and the newly built String are separate objects. == checks identity for objects.','a → A','b → B'],
      ['Compare content','equals checks the characters. A String itself is immutable.','go = go']]]
  ]},
  {title:'Objects and collections',lessons:[
    ['objects','Classes, constructors and interfaces','Which implementation runs through an interface reference?',`Fee fee = new FlatFee(3);
System.out.println(fee.amount());`,'3',[
      ['Define a contract','An interface states which operations callers can use.','Fee.amount()'],
      ['Construct','new runs the constructor. this.units identifies the private field of this object.','FlatFee','units = 3'],
      ['Dispatch','Calling through Fee runs the implementation on the actual object. A class can extend one class and implement several interfaces.','fee.amount() → 3']],{members:`interface Fee { int amount(); }
static class FlatFee implements Fee {
    private final int units;
    FlatFee(int units) { this.units = units; }
    @Override public int amount() { return units; }
}`}],
    ['lists','ArrayList, ArrayDeque and Set','When should you use a list, queue or set?',`var names = new ArrayList<>(List.of("Ana", "Bo", "Ana"));
var line = new ArrayDeque<>(names);
var unique = new HashSet<>(names);
System.out.println(names.get(1) + " " + line.removeFirst() + " " + unique.size());`,'Bo Ana 2',[
      ['List','Like a C++ vector, ArrayList preserves positions and duplicates. Read with get(i), append with add(x).','0 Ana','1 Bo','2 Ana'],
      ['Deque','The front of this queue is the earliest inserted name. removeFirst consumes it.','Ana leaves','Bo','Ana'],
      ['Set','Repeated equal strings occupy a single membership slot. HashSet iteration order is unspecified.','Ana','Bo']]],
    ['maps','HashMap counts and entrySet','How do you write a frequency map in Java?',`Map<String, Integer> counts = new HashMap<>();
for (String word : List.of("red", "blue", "red")) {
    counts.merge(word, 1, Integer::sum);
}
for (Map.Entry<String, Integer> entry : counts.entrySet()) {
    if (entry.getValue() > 1) System.out.println(entry.getKey());
}`,'red',[
      ['First red','Map is the interface. HashMap is a concrete class you can construct. An absent key receives the initial value 1.','red → 1'],
      ['Second red','merge calls Integer.sum on the existing count and the supplied 1.','red → 2','blue → 1'],
      ['Read entries','entrySet() supplies key-value pairs. Read them with getKey() and getValue().','count > 1','print red']]],
    ['generics','Generics and wildcards','Can a method sum both Integer lists and Double lists?',`System.out.println(sum(List.of(2, 3)));
System.out.println(sum(List.of(1.5, 2.5)));`,'5.0\n4.0',[
      ['Choose a type','List<Integer> is not a subtype of List<Number>. The wildcard accepts lists of Number subtypes.','Integer list','Double list'],
      ['Read values','Each element can safely be read as Number. doubleValue() supplies a common numeric representation.','2 → 2.0','3 → 3.0'],
      ['Restrict writes','The concrete element type is unknown, so adding an arbitrary Number is unsafe. Use ? super Integer for a destination that accepts integers.','first sum 5.0','second sum 4.0']],{members:`static double sum(List<? extends Number> items) {
    double result = 0;
    for (Number item : items) result += item.doubleValue();
    return result;
}`}],
    ['ordering','Comparators and priority queues','Which request comes out of the queue first?',`var queue = new PriorityQueue<String>(
    Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));
queue.addAll(List.of("long", "go", "at"));
System.out.println(queue.remove() + " " + queue.remove());`,'at go',[
      ['Order by length','The smallest length wins. Both two-character words precede long.','go: 2','at: 2','long: 4'],
      ['Resolve the tie','thenComparing uses alphabetic order when lengths match.','at before go'],
      ['Remove the head','Repeated removal follows the comparator. Iterating over a heap does not promise sorted order.','at','go']]]
  ]},
  {title:'Everyday APIs and concurrency',lessons:[
    ['files','Exceptions, files and resource cleanup','Who closes the file if reading fails?',`Path file = Files.createTempFile("lesson", ".txt");
try {
    Files.writeString(file, "42");
    try (var reader = Files.newBufferedReader(file)) {
        System.out.println(Integer.parseInt(reader.readLine()));
    }
} finally {
    Files.deleteIfExists(file);
}`,'42',[
      ['Open','Path identifies a file. Opening the reader can throw a checked IOException, which must be caught or declared.','file → reader'],
      ['Read','readLine returns text. parseInt converts the digits and can throw an unchecked NumberFormatException on invalid input.','"42" → 42'],
      ['Close','Try-with-resources closes the reader even on an exception. The outer finally then removes the temporary file.','reader closed','file removed']]],
    ['streams','Lambdas, streams and Optional','When does a stream actually process its elements?',`var first = List.of(2, 5, 8).stream()
    .filter(n -> n % 2 != 0)
    .map(n -> n * n)
    .findFirst();
System.out.println(first.orElse(-1));`,'25',[
      ['Filter','findFirst starts the lazy pipeline. The predicate rejects 2.','2 → skip'],
      ['Map','Five passes the predicate. The lambda squares it.','5 → 25'],
      ['Stop','findFirst returns an Optional containing 25. Eight is never requested. orElse supplies a fallback for an empty result.','Optional[25]']]],
    ['threads','Threads, locks and visibility','Why must a counter update be protected?',`Counter c = new Counter();
Thread a = new Thread(c::increment);
Thread b = new Thread(c::increment);
a.start();
b.start();
a.join();
b.join();
System.out.println(c.value);`,'2',[
      ['Start workers','Either worker can run first. Both share one Counter. Incrementing reads, adds and writes.','A ready','B ready','value 0'],
      ['Lock one object','An instance synchronized method locks this Counter. Each worker finishes its update before the other enters.','0 → 1','1 → 2'],
      ['Join','Both joins complete before main reads value. volatile alone would not make ++ atomic; AtomicInteger.incrementAndGet is another option.','workers done','main reads 2']],{members:`static class Counter {
    int value;
    synchronized void increment() { value++; }
}`}],
    ['futures','Executors and CompletableFuture','How can a result flow into another task?',`var pool = Executors.newSingleThreadExecutor();
try {
    var cost = CompletableFuture.supplyAsync(() -> 7, pool)
        .thenApply(n -> n * 3);
    System.out.println(cost.join());
} finally {
    pool.shutdown();
}`,'21',[
      ['Schedule','supplyAsync schedules a supplier on the supplied executor and returns a future.','queued → 7'],
      ['Transform','thenApply computes a new value when the first stage succeeds. It does not promise a different thread.','7 × 3 → 21'],
      ['Collect','join waits for completion and propagates failure as an unchecked completion exception. The finally block shuts down the pool.','main reads 21']]],
    ['virtual','Virtual threads','What changes when a task runs on a virtual thread?',`Thread worker = Thread.startVirtualThread(() ->
    System.out.println(Thread.currentThread().isVirtual()));
worker.join();`,'true',[
      ['Start','A virtual thread is scheduled by the JVM on carrier threads. Its Java code runs in the ordinary thread model.','task → virtual thread'],
      ['Run','Inside the task, currentThread identifies the virtual worker. Virtual threads suit many concurrent blocking tasks.','isVirtual() → true'],
      ['Join','The caller waits for the worker. Shared state still needs coordination and scarce resources still need limits.','worker done','main continues']],{feature:'Java 21'}]
  ]},
  {title:'Modern Java',lessons:[
    ['switch','Enums and switch expressions','How do you make every enum case produce a value?',`Day day = Day.SAT;
int hours = switch (day) {
    case MON, TUE -> 8;
    case SAT -> 4;
};
System.out.println(hours);`,'4',[
      ['Enumerate','An enum defines a fixed set of named values.','MON','TUE','SAT'],
      ['Match','The switch expression must cover the possible values. Arrow cases do not fall through.','SAT → 4'],
      ['Assign','The selected value becomes hours. A multi-statement arm can return a value with yield.','hours = 4']],{feature:'Switch expressions · Java 14',members:'enum Day { MON, TUE, SAT }'}],
    ['records','Records, sealed types and pattern matching','Which branch can unpack a payment into its amount?',`Payment p = new Cash(7);
int amount = switch (p) {
    case Cash(int value) -> value;
    case Gift() -> 0;
};
System.out.println(amount);`,'7',[
      ['Restrict the family','A sealed interface lists its permitted implementations. Records generate accessors and value-based equality.','Payment','Cash','Gift'],
      ['Match and unpack','The Cash record pattern extracts the component into a local variable. A record’s fields are final; referenced objects can still be mutable.','Cash(7) → value 7'],
      ['Check coverage','Both permitted types have cases. Adding a third implementation makes this switch require review when recompiled.','result 7']],{feature:'Records 16 · sealed types 17 · record patterns 21',members:`sealed interface Payment permits Cash, Gift {}
record Cash(int amount) implements Payment {}
record Gift() implements Payment {}`}],
    ['sequenced','Sequenced collections','What does a reversed list show after the original changes?',`var stages = new ArrayList<>(List.of("read", "test"));
var reverse = stages.reversed();
stages.addFirst("plan");
System.out.println(reverse);`,'[test, read, plan]',[
      ['Create','The list has a defined encounter order.','read','test'],
      ['Reverse','reversed returns a view of the backing list.','test','read'],
      ['Insert','An insertion at the front of the original appears at the end of the reversed view.','test','read','plan']],{feature:'Java 21'}],
    ['gatherers','Stream gatherers','What happens to the last group if the stream has odd length?',`var pairs = List.of(1, 2, 3, 4, 5).stream()
    .gather(java.util.stream.Gatherers.windowFixed(2))
    .toList();
System.out.println(pairs);`,'[[1, 2], [3, 4], [5]]',[
      ['First window','windowFixed gathers consecutive elements up to the requested size.','1','2'],
      ['Next window','The next pair starts immediately after the previous pair.','3','4'],
      ['Finish','When the stream ends, a remaining partial window is emitted.','[1, 2]','[3, 4]','[5]']],{version:24,feature:'Java 24'}],
    ['compact','Compact source files and instance main','How small can a complete Java program be?',`void main() {
    var language = "Java";
    IO.println(language);
}`,'Java',[
      ['Save the file','A compact source file can declare main without writing an enclosing class.','Main.java'],
      ['Launch','The launcher can invoke an instance main method. var infers the local type from the initializer.','language → String'],
      ['Print','The IO convenience API prints the value. The regular class-based entry point remains available for larger examples.','Java']],{version:25,feature:'Java 25',standalone:true}],
    ['scoped','Scoped values','How can a called method read a request ID without adding a parameter?',`ScopedValue.where(REQUEST, "req-7").run(() -> logRequest());
System.out.println(REQUEST.isBound());`,'req-7\nfalse',[
      ['Declare a key','A ScopedValue key carries context during a bounded call.','REQUEST unbound'],
      ['Bind for the call','Inside run, logRequest reads the binding. No request ID appears in its method signature.','REQUEST → req-7'],
      ['Exit','Leaving run restores the previous binding. Here the surrounding scope was unbound.','isBound() → false']],{version:25,feature:'Java 25',members:`static final ScopedValue<String> REQUEST = ScopedValue.newInstance();
static void logRequest() { System.out.println(REQUEST.get()); }`}],
    ['http3','HTTP/3 in the Java client','Does choosing a protocol mean a server has already accepted it?',`var client = java.net.http.HttpClient.newBuilder()
    .version(java.net.http.HttpClient.Version.HTTP_3)
    .build();
System.out.println(client.version());`,'HTTP_3',[
      ['Configure','Select the preferred protocol when constructing an HTTP client.','builder → HTTP_3'],
      ['Build','Creating the client makes no network request.','client configured'],
      ['Inspect','version() here reports the preferred version. After a real exchange, inspect the response version to see what was used.','HTTP_3']],{version:26,feature:'Java 26'}],
    ['preview','Primitive patterns in preview','Can this int be represented exactly as a byte?',`int small = 42;
int large = 300;
System.out.println(small instanceof byte);
System.out.println(large instanceof byte);`,'true\nfalse',[
      ['Set the range','A byte can represent integers from −128 through 127.','−128','0','127'],
      ['Check 42','The value fits exactly. A primitive pattern can check this conversion without silently truncating.','42 → true'],
      ['Check 300','The larger value is outside the range. This example requires the matching release and preview flag.','300 → false']],{version:27,feature:'Java 27 · fifth preview',preview:true}]
  ]}
];

javaPath[0].lessons.push(
  ['input','Read input and call an overloaded method','What happens when a number is followed by a whole line?',`var input = new Scanner("7\\nMira Khan\\n");
int age = input.nextInt();
input.nextLine(); // Consume the rest of the number line.
String name = input.nextLine();
System.out.println(label(name) + " " + label(age));`,'Mira Khan 7',[
    ['Read a token','nextInt consumes the digits but leaves the line ending.','7','↵','Mira Khan'],
    ['Read the line','The first nextLine consumes the empty remainder. The second reads the complete name including the space.','Mira Khan'],
    ['Choose an overload','The compiler selects a method by its parameter types. To read keyboard input, pass System.in to Scanner.','label(String)','label(int)']],{members:`static String label(String value) { return value; }
static String label(int value) { return Integer.toString(value); }`}]
);

javaPath[2].lessons.push(
  ['heap','The JVM, object lifetime and final','Does a final reference make a list immutable?',`final List<String> first = new ArrayList<>();
List<String> second = first;
second.add("new");
second = null;
System.out.println(first);`,'[new]',[
    ['Allocate','The JVM executes bytecode. A new list is a heap object; two local references can point to it.','first → list','second → list'],
    ['Mutate','final prevents assigning a different reference to first. The mutable object can still change.','list = [new]'],
    ['Drop one reference','first still reaches the list. Garbage collection can reclaim an object only after it is unreachable; collection timing is unspecified.','first → list','second → null']]]
);

javaPath[3].lessons.splice(5,0,
  ['constructors','Flexible constructor bodies and module imports','Can a subclass validate an argument before passing it to its parent?',`import module java.base;

class Main {
    static class Batch {
        final int size;
        Batch(int size) { this.size = size; }
    }

    static class CheckedBatch extends Batch {
        CheckedBatch(List<String> rows) {
            if (rows.isEmpty()) throw new IllegalArgumentException("empty");
            int count = rows.size();
            super(count);
        }
    }

    public static void main(String[] args) {
        System.out.println(new CheckedBatch(List.of("A", "B")).size);
    }
}`,'2',[
    ['Import','The module import makes public types from exported packages of java.base available by simple name, including List.','java.base → java.util.List'],
    ['Validate','The subclass checks the argument and computes a local count before calling super. Early-construction rules restrict use of the object under construction.','A','B','count = 2'],
    ['Initialize','The superclass stores the validated size. An empty input would have thrown before reaching super.','Batch.size = 2']],{version:25,feature:'Java 25',standalone:true}]
);

const javaLessons = javaPath.flatMap(group => group.lessons);
function javaSource(lesson) {
  const body = lesson[3], options = lesson[6] || {};
  if (options.standalone) return body;
  const indent = (source, spaces) => source.split('\n').map(line => ' '.repeat(spaces) + line).join('\n');
  const imports = [];
  if (/\b(List|Map|Scanner|ArrayDeque|PriorityQueue|ArrayList)\b/.test(body)) imports.push('import java.util.*;');
  if (/\bExecutors\b/.test(body)) imports.push('import java.util.concurrent.*;');
  if (/\bFiles\b/.test(body)) imports.push('import java.nio.file.*;');
  return (imports.length ? imports.join('\n') + '\n\n' : '') + 'class Main {\n' +
    (options.members ? indent(options.members,4) + '\n\n' : '') +
    '    public static void main(String[] args)' + (/\b(Files|join\(\))/.test(body) ? ' throws Exception' : '') +
    ' {\n' + indent(body,8) + '\n    }\n}';
}

function javaPage(key) {
  const index = javaLessons.findIndex(([slug]) => slug === key);
  if (index < 0) return '<h1>Learn Java</h1><p class="lead">Read a short program, predict its output, then step through what the JVM does.</p>' +
    '<div class="study-links"><a href="#java/main">Start with your first program →</a><a href="#lld">Practice Java low-level design</a></div>' +
    javaPath.map((group,i) => '<details class="card"'+(i===0?' open':'')+'><summary><strong>'+esc(group.title)+'</strong> · '+group.lessons.length+' lessons</summary><div class="labgrid">'+group.lessons.map(([slug,title,question]) =>
      '<a class="lab-card" href="#java/'+slug+'"><strong>'+esc(title)+'</strong><span>'+esc(question)+'</span></a>').join('')+'</div></details>').join('') +
    '<p><a href="https://dev.java/learn/">Java learning guides</a> · <a href="https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html">Language changes by release</a></p>';
  const lesson = javaLessons[index];
  const [,title,question,,output,steps,options={}] = lesson;
  const frames = steps.map(([heading,note,...values]) => pictureStep(heading,note,pictureRow('Program state',values,values.map((_,i)=>i))));
  const run = options.preview ? 'java --enable-preview --source '+options.version+' Main.java' : 'java Main.java';
  const source = javaSource(lesson);
  return '<div class="crumb"><a href="#java">Learn Java</a> · '+esc(javaPath.find(group=>group.lessons.includes(lesson)).title)+'</div>' +
    '<h1>'+esc(title)+'</h1><p class="lead">'+esc(question)+'</p><p>'+esc(options.feature || 'Core Java')+' · Example uses JDK '+(options.version || 21)+(options.preview?' with preview enabled':' or later')+'</p>' +
    '<div class="codehead"><strong>Main.java</strong><button type="button" onclick="copyCode(\'java-example\')">Copy program</button></div>' +
    '<pre class="codeblock" id="java-example"><code>'+highlight(source)+'</code></pre>' +
    '<details class="card"><summary>Check your predicted output</summary><pre>'+esc(output)+'</pre></details>'+
    trace(frames,'Walk through the program')+
    '<p>Save the program as <code>Main.java</code> and run <code>'+esc(run)+'</code>.</p>'+
    '<div class="study-links"><a href="#java">All Java lessons</a>'+
    (index>0?'<a href="#java/'+javaLessons[index-1][0]+'">← '+esc(javaLessons[index-1][1])+'</a>':'')+
    (index+1<javaLessons.length?'<a href="#java/'+javaLessons[index+1][0]+'">'+esc(javaLessons[index+1][1])+' →</a>':'<a href="#lld">Continue to Java design →</a>')+'</div>';
}
