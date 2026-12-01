---
title: "BM25 Explained: How Search Engines Decide Which Document Deserves First Place"
description: "From a librarian counting words to probabilistic information retrieval, BM25 variants, and hybrid search in modern AI systems."
publishedDate: 2026-12-01
topics:
  - Search
  - Retrieval
  - AI Engineering
draft: false
---

Imagine walking into a library containing one million books.

You ask the librarian:

**"Find me the best book about a dragon breathing fire."**

The librarian finds three books:

- **Book A:** A 50-page story mentioning "dragon" 15 times.
- **Book B:** A 500-page fantasy encyclopedia mentioning "dragon" 20 times.
- **Book C:** A 100-page story mentioning "dragon" 5 times and "fire" 12 times.

Which book should come first?

If the librarian only counts the word "dragon", Book B wins.

But Book B is enormous. Twenty mentions scattered across 500 pages might not mean much.

Book A is much shorter and mentions dragons frequently.

Book C mentions dragons fewer times, but it also talks extensively about fire, which is part of our search.

Clearly, **counting matching words is not enough to rank documents intelligently.**

This seemingly simple problem helped inspire decades of information retrieval research.

One of the most influential results of that research is BM25.

By the end of this article, we will understand why BM25 exists, where it came from, what every part of its formula means, why its probabilistic foundations matter, how its variants differ, and how it fits into today's AI search systems.

---

## 1. Before BM25: Why Search Needed Something Better

The fundamental problem of information retrieval is straightforward:

**Given a query and a collection of documents, which documents should we return, and in what order?**

Early retrieval systems used several approaches.

### Boolean retrieval: Does the word exist?

Imagine searching for:

`dragon AND fire`

A Boolean retrieval system identifies documents containing both terms.

It can answer whether a document matches the condition.

But what happens if 10,000 documents match?

Boolean retrieval alone doesn't tell us which is best.

Think of Boolean retrieval as a security guard checking whether books qualify to enter a competition.

It decides who gets in, but doesn't select the winner.

### Term frequency: How often does it appear?

A natural improvement is to count matching words.

Suppose:

| Document | "Dragon" occurrences |
|---|---:|
| A | 3 |
| B | 20 |
| C | 8 |

A simple term-frequency ranking would produce:

B → C → A.

However, this creates two problems.

First, a long document naturally has more opportunities to contain a word.

Second, a document repeating the word hundreds of times could dominate the ranking, even if those repetitions add little value.

We needed something more sophisticated.

### TF-IDF: Not all words are equally useful

Researchers recognised an important distinction:

**A word's importance depends not only on how often it appears inside a document, but also on how common it is across the entire collection.**

Consider two words:

- "the" appears in practically every document.
- "dragon" appears in relatively few documents.

Finding "the" tells us almost nothing about which document matches our topic.

Finding "dragon" narrows the possibilities dramatically.

This idea became central to TF-IDF: Term Frequency–Inverse Document Frequency.

TF-IDF was a major improvement, but conventional TF-IDF formulations do not automatically solve term-frequency saturation and document-length normalisation as effectively as BM25.

That's where probabilistic ranking research enters the story.

---

## 2. The History of BM25: From Libraries to Search Engines

BM25 was not invented overnight.

Its development spans decades of information retrieval research.

### The 1970s: Probabilistic information retrieval

Researchers including Stephen Robertson and Karen Spärck Jones explored a different way of thinking about search.

Instead of asking only:

"How many words match?"

They asked:

**"What evidence makes this document more likely to be relevant to the user's information need?"**

This helped establish the probabilistic relevance framework.

The central idea was that a retrieval system should order documents by their estimated probability of relevance.

This philosophy would eventually lead to BM25.

### 1982–1989: The Okapi search project

An experimental information retrieval system called **Okapi** was developed at the Polytechnic of Central London, now part of the University of Westminster.

Okapi originally stood for *Online Keyword Access to Public Information*.

It was not merely a mathematical formula. It was a functioning search system that researchers used to experiment with retrieval algorithms and user interfaces.

Early Okapi systems supported real library catalogue searches.

Researchers could observe how people searched, inspect whether results were useful, and experiment with different ranking methods.

### 1989 onward: City University London

The Okapi research project moved to City University London in 1989.

During the 1990s, Stephen Robertson, Steve Walker, and collaborators developed and refined the ranking functions associated with BM25.

An important 1994 paper by Robertson and Walker, *Some Simple Effective Approximations to the 2-Poisson Model for Probabilistic Weighted Retrieval*, examined how to incorporate term frequency, document length, and query-term frequency into probabilistic retrieval.

### Why the name BM25?

**BM stands for Best Matching (or Best Match).**

The number **25** comes from the numbering of experimental ranking functions in the Best Match family.

It does not refer to 25 parameters, 25 words, or 25 documents.

The name reflects the history of experimenting with and refining retrieval formulas.

### The timeline to remember

| Period | Development |
|---|---|
| 1970s | Probabilistic relevance and term-weighting research |
| 1982–1989 | Okapi project at Polytechnic of Central London |
| 1989 | Okapi research moves to City University London |
| 1990s | BM25 developed and evaluated |
| 1994 | Influential Robertson–Walker probabilistic retrieval paper |
| 2004 | BM25F extension for multiple document fields |
| 2010s | Research into BM25L, BM25+, and adaptive variants |
| Today | BM25 widely used in full-text retrieval, frequently combined with semantic search |

**Remember:** Okapi was the experimental search system. BM25 is the ranking function that emerged from that research.

---

## 3. What Does Lexical Search Mean?

Before understanding BM25, we need one important term.

**Lexical means related to words or vocabulary.**

Lexical search finds documents using terms from the query.

Suppose we search:

`cheap car`

A lexical search engine looks for those words, or related indexed forms produced by text processing.

A semantic search system may retrieve:

`affordable automobile`

even though the words differ.

That is the core distinction.

**Lexical search examines word-level matches. Semantic search examines representations of meaning.**

BM25 is a lexical ranking algorithm.

It does not understand what a dragon is, what Python programming means, or whether two sentences express the same idea.

It uses statistics about matching terms.

However, lexical search is not necessarily restricted to exact raw strings. A search pipeline may perform case normalisation, stemming, tokenisation, or synonym expansion before BM25 is applied.

For example, stemming may make "running" and "runs" searchable using the same root.

BM25 then scores the resulting indexed terms.

---

## 4. The Three Questions BM25 Asks

Forget mathematics for a moment.

Imagine our librarian giving every matching book points using three judges.

### Judge 1: Frequency — How often does the word appear?

A document mentioning "dragon" five times might be more relevant than one mentioning it once.

But does mentioning "dragon" 100 times make it 100 times more relevant?

Probably not.

The first few occurrences provide useful evidence. Later repetitions provide increasingly little additional evidence.

BM25 captures this through **term-frequency saturation**.

### Judge 2: Rarity — How special is this word?

Imagine searching one million documents.

The word "the" appears in 990,000 documents.

The word "dragon" appears in 2,000 documents.

Which word helps us narrow the search?

"Dragon", obviously.

This is the intuition behind **Inverse Document Frequency (IDF)**.

Rare words generally carry more distinguishing power than common words.

There is an important caveat: rare words are not necessarily relevant. A typo can also be rare. IDF measures how informative a term's occurrence may be, not whether its meaning matches the user's intent.

### Judge 3: Fairness — How big is the document?

Imagine two books:

Book A contains 50 words and mentions "dragon" three times.

Book B contains 500 words and also mentions "dragon" three times.

Book A is shorter, so those three occurrences offer stronger evidence that the book is focused on dragons.

BM25 therefore adjusts term-frequency evidence using document length.

This is called **document-length normalisation**.

### The mental model

Every query word earns points:

**Word points = Rarity × Length-adjusted, saturation-aware frequency**

We repeat this calculation for each query word.

Then we add the points together.

The document with the highest score ranks first.

That is BM25 in one sentence.

---

## 5. The Actual BM25 Ranking Formula

Now let's introduce the mathematics.

A commonly used BM25 formulation is:

$$
\boxed{
BM25(D,Q)=
\sum_{t\in Q}
IDF(t)
\frac{f(t,D)(k_1+1)}
{f(t,D)+k_1\left(1-b+b\frac{|D|}{avgdl}\right)}
}
$$

The formula might look intimidating, but every part solves a problem we have already discussed.

Let's decode it.

| Symbol | Meaning |
|---|---|
| $D$ | The document being evaluated |
| $Q$ | The user's search query |
| $t$ | One search term |
| $f(t,D)$ | Number of times the term appears in the document |
| $IDF(t)$ | Rarity or inverse document frequency of the term |
| $\lvert D\rvert$ | Length of the document |
| $avgdl$ | Average document length in the collection |
| $k_1$ | Controls frequency saturation |
| $b$ | Controls length normalisation |
| $\sum$ | Add the score contribution of each query term |

Common starting parameters are:

$$
k_1=1.2,\qquad b=0.75
$$

These are defaults or starting points, not universal optimal values.

The most useful way to understand the equation is to separate it into three components.

---

## 6. Part One: Term Frequency and Saturation

Let's temporarily ignore document length and assume the document has exactly the average length.

Then:

$$
\frac{|D|}{avgdl}=1
$$

The length-normalisation expression becomes:

$$
1-b+b(1)=1
$$

Our frequency factor simplifies to:

$$
TF_{\text{BM25}}=\frac{f(k_1+1)}{f+k_1}
$$

Set $k_1=1.2$:

$$
TF_{\text{BM25}}=\frac{2.2f}{f+1.2}
$$

Now let's calculate a few values.

| Word occurrences | Adjusted frequency |
|---:|---:|
| 1 | 1.000 |
| 2 | 1.375 |
| 3 | 1.571 |
| 5 | 1.774 |
| 10 | 1.964 |
| 20 | 2.075 |
| 100 | 2.174 |

Notice something remarkable.

Increasing occurrences from 1 to 3 makes a noticeable difference.

Increasing from 20 to 100 makes very little difference.

Even with 1,000 or one million occurrences, this factor approaches a maximum of 2.2.

Why?

Because as $f$ becomes very large:

$$
\frac{f(k_1+1)}{f+k_1}\longrightarrow k_1+1
$$

With $k_1=1.2$, the limit is 2.2.

This is called **saturation**.

### Why do we want saturation?

Imagine a document containing:

"dragon dragon dragon dragon dragon dragon ..."

We don't want endless repetition to produce unlimited rewards.

BM25 increases the score when a term appears more often, but the additional benefit gradually shrinks.

**Important:** BM25 does not punish repeated words by directly decreasing their scores. Each additional occurrence raises the term's contribution, provided the document length is held fixed. It simply raises it by less than the previous occurrence.

In a real document, adding words also changes its length, so the combined effect can differ.

### What does $k_1$ control?

Think of $k_1$ as a knob controlling how quickly repetition stops being rewarding.

- Smaller $k_1$: Term-frequency evidence saturates faster.
- Larger $k_1$: Extra occurrences continue to matter more strongly.
- $k_1=0$: For a present term, the multiplier becomes 1 regardless of frequency.

With larger $k_1$, documents benefit more from additional matching occurrences.

A useful starting value is 1.2, although retrieval systems may require tuning.

**Memory trick:** $k_1$ controls how patient BM25 is with repetition.

---

## 7. Part Two: Document-Length Normalisation

Now imagine the two books again.

Both contain "dragon" three times:

| | Book A | Book B |
|---|---:|---:|
| Document length | 50 words | 200 words |
| "Dragon" occurrences | 3 | 3 |

Should both receive exactly the same score?

Not necessarily.

The three mentions offer stronger evidence in the shorter document.

BM25 adjusts for this difference through:

$$
L=1-b+b\frac{|D|}{avgdl}
$$

Here $L$ is a convenient shorthand for the length-normalisation factor.

Assume the average document length is 100 words.

And set:

$$
b=0.75
$$

### Book A: 50 words

$$
L_A=1-0.75+0.75\frac{50}{100}
$$

$$
L_A=0.25+0.375=\boxed{0.625}
$$

### Book B: 200 words

$$
L_B=1-0.75+0.75\frac{200}{100}
$$

$$
L_B=0.25+1.5=\boxed{1.75}
$$

We substitute these factors into the denominator:

$$
TF_{\text{BM25}}=\frac{f(k_1+1)}{f+k_1L}
$$

For Book A:

$$
TF_A=\frac{3(2.2)}{3+1.2(0.625)}
=\frac{6.6}{3.75}
=\boxed{1.76}
$$

For Book B:

$$
TF_B=\frac{3(2.2)}{3+1.2(1.75)}
=\frac{6.6}{5.1}
\approx\boxed{1.294}
$$

Book A receives a higher adjusted frequency score.

Both mention "dragon" three times, but the shorter document receives a stronger relevance signal.

### What does $b$ control?

The parameter $b$ determines how much document length matters.

| $b$ | Behaviour |
|---|---|
| 0 | Ignores document length |
| 0.5 | Applies partial length normalisation |
| 0.75 | Common default |
| 1 | Applies full length normalisation |

If $b=0$:

$$
L=1
$$

Every document receives the same length factor.

If $b=1$:

$$
L=\frac{|D|}{avgdl}
$$

The adjustment depends fully on the ratio between document length and average length.

### Does BM25 simply calculate word concentration?

No. This is a subtle but important distinction.

Word concentration could be expressed as:

$$
\frac{\text{Matching word occurrences}}{\text{Document length}}
$$

BM25 does not directly use this ratio as its score.

It combines term frequency and document length inside a nonlinear saturation function.

That is important because a purely concentration-based system may overvalue extremely short documents.

A two-word document containing one matching word has a concentration of 50%, but that does not necessarily make it more useful than a detailed 500-word explanation.

BM25 balances these signals rather than assuming concentration alone proves relevance.

**Memory trick:** $b$ is the fairness knob for book sizes.

---

## 8. Part Three: Inverse Document Frequency (IDF)

We have handled frequency and length.

Now we need to understand why certain words deserve more points than others.

Imagine a collection containing 100 documents.

Suppose:

- "Python" appears in 10 documents.
- "Programming" appears in 90 documents.

A document containing "Python" gives us a more distinctive clue than one containing "programming".

This idea can be measured mathematically.

### The IDF formula

A widely used non-negative IDF formulation, used by Lucene, is:

$$
\boxed{
IDF(t)=
\ln\left(1+\frac{N-df(t)+0.5}{df(t)+0.5}\right)
}
$$

Where:

- $N$: Total number of documents.
- $df(t)$: Number of documents containing the term at least once.
- $\ln$: Natural logarithm.

A crucial distinction:

**Document frequency counts documents, not total occurrences.**

If "Python" appears 50 times in one document, that document contributes only 1 to its document frequency.

### Example: "Python"

$$
N=100,\qquad df(\text{Python})=10
$$

$$
IDF(\text{Python})
=\ln\left(1+\frac{100-10+0.5}{10+0.5}\right)
$$

$$
IDF(\text{Python})\approx\boxed{2.264}
$$

### Example: "Programming"

$$
N=100,\qquad df(\text{Programming})=90
$$

$$
IDF(\text{Programming})
=\ln\left(1+\frac{100-90+0.5}{90+0.5}\right)
$$

$$
IDF(\text{Programming})\approx\boxed{0.110}
$$

Look at the difference.

"Python" receives far greater importance because it appears in fewer documents.

### Why the logarithm?

Without a logarithm, a term that appears in extremely few documents could receive an excessively large weight.

The logarithm compresses the range of possible values.

It allows rare terms to be more influential without making their rarity explode uncontrollably.

### Why is IDF related to information theory?

In information theory, less probable events can carry more information when they occur.

If something happens almost everywhere, observing it tells us very little.

If it happens rarely, observing it can narrow down possibilities substantially.

In a simplified form, information content is:

$$
I(x)=-\log P(x)
$$

The less probable an event is, the greater its information content.

IDF follows a related intuition.

There is no guarantee that a rare word is useful, but rarity is often a good statistical indicator of how discriminative a term may be.

### Why do different websites show different IDF formulas?

Because there is more than one BM25 scoring convention.

The original Robertson–Spärck Jones-style probabilistic IDF is often written as:

$$
IDF_{\text{RSJ}}(t)=
\ln\left(\frac{N-df(t)+0.5}{df(t)+0.5}\right)
$$

This can become negative when a term appears in more than half the documents.

That can cause counterintuitive scoring behaviour in some settings.

Lucene uses:

$$
IDF_{\text{Lucene}}(t)=
\ln\left(1+\frac{N-df(t)+0.5}{df(t)+0.5}\right)
$$

which remains positive.

Other implementations use still different conventions, smoothing, or floors for negative IDF values.

**The lesson:** Never assume that two tools labelled "BM25" calculate identical numerical scores.

Their IDF choices matter.

---

## 9. Complete BM25 Calculation: One Query, Two Documents

Let's combine everything.

Our query is:

`dragon`

We have 100 documents.

The word "dragon" appears in 10 documents.

The average document length is 100 words.

And our two candidate documents are:

| Property | Document A | Document B |
|---|---:|---:|
| Length | 50 | 200 |
| "Dragon" occurrences | 3 | 3 |
| $k_1$ | 1.2 | 1.2 |
| $b$ | 0.75 | 0.75 |

We already calculated:

$$
IDF(\text{dragon})\approx2.264
$$

For Document A, the adjusted frequency is:

$$
TF_A=1.76
$$

Therefore:

$$
BM25(A)=2.264\times1.76
$$

$$
\boxed{BM25(A)\approx3.984}
$$

For Document B:

$$
TF_B\approx1.294
$$

Therefore:

$$
BM25(B)=2.264\times1.294
$$

$$
\boxed{BM25(B)\approx2.930}
$$

### Final ranking

| Rank | Document | BM25 score |
|---:|---|---:|
| 1 | Document A | 3.984 |
| 2 | Document B | 2.930 |

Document A wins.

Why?

Because both documents contain the same number of matching terms, but Document A is shorter.

Its adjusted term frequency is higher.

### What does a score of 3.984 mean?

It does not mean:

- 3.984% relevant.
- 39.84% relevant.
- 98.4% relevant.

It is simply a relevance-ranking score.

In general, BM25 scores are meaningful for comparing candidates under the same query, scoring configuration, and collection statistics.

They are not calibrated probabilities.

---

## 10. A More Realistic Example: Multiple Query Terms

So far, we have searched for a single word.

Real search queries contain multiple terms.

Let's search for:

**"Python machine learning"**

Suppose our tiny search engine contains five documents.

| Document | Content |
|---|---|
| A | python python python machine learning |
| B | python programming basics for beginners |
| C | machine learning with neural networks and statistics and practice |
| D | machine learning machine learning fundamentals |
| E | gardening flowers need sun and water |

For this educational example, we lowercase the text and split on spaces without removing any words.

The document lengths are:

| Document | Number of tokens |
|---|---:|
| A | 5 |
| B | 5 |
| C | 9 |
| D | 5 |
| E | 6 |

The average document length is:

$$
avgdl=\frac{5+5+9+5+6}{5}=\boxed{6}
$$

Now calculate document frequency.

| Query term | Documents containing it | DF |
|---|---|---:|
| python | A, B | 2 |
| machine | A, C, D | 3 |
| learning | A, C, D | 3 |

Using Lucene-style IDF:

$$
IDF(\text{python})\approx0.875
$$

$$
IDF(\text{machine})\approx0.539
$$

$$
IDF(\text{learning})\approx0.539
$$

"Python" receives a higher weight because it appears in fewer documents.

### Calculating Document A

Document A contains:

- python: 3 occurrences
- machine: 1 occurrence
- learning: 1 occurrence

Its length is 5 and the collection average is 6.

So:

$$
L_A=0.25+0.75\frac{5}{6}=0.875
$$

For "python":

$$
Score(\text{python},A)
=0.875\times\frac{3(2.2)}{3+1.2(0.875)}
\approx1.427
$$

For "machine":

$$
Score(\text{machine},A)
=0.539\times\frac{1(2.2)}{1+1.2(0.875)}
\approx0.578
$$

"Learning" has the same frequency and IDF as "machine" in this example:

$$
Score(\text{learning},A)\approx0.578
$$

Add them together:

$$
BM25(A)\approx1.427+0.578+0.578
$$

$$
\boxed{BM25(A)\approx2.584}
$$

### Final results for all five documents

With $k_1=1.2$ and $b=0.75$:

| Rank | Document | BM25 score |
|---:|---|---:|
| 1 | A | 2.584 |
| 2 | D | 1.555 |
| 3 | B | 0.940 |
| 4 | C | 0.895 |
| 5 | E | 0.000 |

Document A wins because it matches all three query terms, and "python" appears several times.

Document D comes second because it matches "machine" and "learning" repeatedly.

One interesting result: Document B scores slightly higher than Document C, even though C contains two query terms while B contains only one.

Why?

Because "python" has a higher IDF than "machine" or "learning", and Document C is longer.

This illustrates an important limitation:

**BM25 does not guarantee that the document matching the most distinct query terms wins.**

It calculates a weighted relevance score.

Whether the ranking matches the user's real information need is another question.

---

## 11. Why Is BM25 Called a Probabilistic Retrieval Model?

This is where BM25 becomes more interesting than a simple scoring trick.

Its origins lie in the **Probabilistic Relevance Framework**.

The theoretical goal is to rank documents according to their estimated probability of being relevant to the query.

That can be written as:

$$
P(R=1\mid D,Q)
$$

Where:

- $R=1$: The document is relevant.
- $D$: The document.
- $Q$: The query.

The notation means:

**What is the probability that this document is relevant, given the document and the query?**

This is conditional probability.

### An intuitive example

Imagine 100 documents.

Ten contain the word "Python".

A human reviewer examines those ten documents and finds that six are relevant to a particular information need.

Then:

$$
P(\text{Relevant}\mid\text{Contains Python})
=\frac{6}{10}
=0.6
$$

This is an example of conditional probability.

It is not the calculation performed by BM25, but it illustrates the type of question probabilistic retrieval research was trying to address.

### From probability to evidence

Suppose we knew:

- $p$: Probability a term appears in a relevant document.
- $u$: Probability the same term appears in a non-relevant document.

A classical probabilistic relevance weight can be expressed as:

$$
w(t)=\ln\left(\frac{p(1-u)}{u(1-p)}\right)
$$

Imagine:

$$
p=0.8,\qquad u=0.1
$$

Then:

$$
w(t)=\ln\left(\frac{0.8(0.9)}{0.1(0.2)}\right)
$$

$$
w(t)=\ln(36)\approx3.584
$$

The word provides strong positive evidence because it is much more likely to appear in relevant documents than irrelevant ones.

This weight is a log odds ratio, not a direct relevance probability.

### What if we don't know which documents are relevant?

This is the difficult part.

In a typical search engine, we do not have human relevance judgements for every query.

The classical probabilistic framework allows approximations based on collection statistics.

That is one of the reasons IDF became so important.

Rarer terms often provide more evidence about which documents deserve attention.

### How did term frequency enter the model?

Early probabilistic models considered whether terms were present or absent.

But the number of occurrences also seemed useful.

Research into term-frequency distributions, including the 2-Poisson model and later approximations, helped motivate practical functions that account for frequency, document length, and saturation.

BM25 combines these insights into a computationally useful ranking formula.

### Is BM25 calculating conditional probabilities directly?

No.

This distinction is worth remembering.

**BM25 has probabilistic theoretical foundations, but the usual implementation calculates a ranking score, not $P(R=1\mid D,Q)$ itself.**

The formula is not a probability calculator that outputs a value between 0 and 1.

It is a practical approximation developed within a probabilistic relevance tradition.

The historical principle is called the **Probability Ranking Principle**: under its assumptions, ranking documents by decreasing probability of relevance optimises certain retrieval objectives.

Think of BM25 as a useful engineering outcome of that theoretical research.

---

## 12. How BM25 Works Inside a Real Search Engine

Understanding the scoring formula is only half the story.

How can a search engine handle millions of documents without reading every document from beginning to end for every query?

The answer is an **inverted index**.

### What is an inverted index?

Normally, we think of a document as containing words:

Document A → python, machine, learning

Document B → python, programming

Document C → machine, learning

An inverted index turns this relationship around:

| Term | Documents containing it |
|---|---|
| python | A, B |
| machine | A, C |
| learning | A, C |
| programming | B |

A production inverted index also stores information such as term frequencies, and often positions and other statistics.

Now, when someone searches for "python", the search engine can look directly at the documents associated with that term.

It doesn't need to scan every document's full text.

### The BM25 search pipeline

**Step 1: Index the documents.** Split text into tokens, apply the chosen analysis process, and build the inverted index.

**Step 2: Store statistics.** Track term frequencies, document frequencies, document lengths, and average document length.

**Step 3: Process the query.** Apply compatible tokenisation and text analysis to the search query.

**Step 4: Retrieve candidates.** Use the inverted index to identify documents containing relevant query terms.

**Step 5: Calculate BM25 scores.** For each candidate, calculate the contribution of each query term.

**Step 6: Rank and return.** Sort candidates by score and return the highest-ranking documents.

### Is BM25 a search engine?

No.

BM25 is a **ranking function**.

An inverted index is a data structure used to retrieve matching documents efficiently.

A search engine combines indexing, query processing, retrieval, ranking, and serving.

This distinction matters because implementing BM25 alone does not create a production-quality search engine.

---

## 13. Implement BM25 From Scratch in Python

Let's turn the mathematics into code.

We will implement a small BM25 scorer without a machine learning model or an external search library.

```python
import math
from collections import Counter


documents = {
    "A": "python python python machine learning",
    "B": "python programming basics for beginners",
    "C": "machine learning with neural networks and statistics and practice",
    "D": "machine learning machine learning fundamentals",
    "E": "gardening flowers need sun and water",
}


def tokenize(text):
    return text.lower().split()


def bm25_search(documents, query, k1=1.2, b=0.75):
    tokenized = {
        doc_id: tokenize(text)
        for doc_id, text in documents.items()
    }

    N = len(tokenized)

    avgdl = (
        sum(len(tokens) for tokens in tokenized.values())
        / N
    )

    query_terms = set(tokenize(query))

    document_frequency = {
        term: sum(
            1
            for tokens in tokenized.values()
            if term in tokens
        )
        for term in query_terms
    }

    scores = {}

    for doc_id, tokens in tokenized.items():
        counts = Counter(tokens)
        dl = len(tokens)

        length_factor = 1 - b + b * (dl / avgdl)

        score = 0.0

        for term in query_terms:
            tf = counts[term]

            if tf == 0:
                continue

            df = document_frequency[term]

            idf = math.log(
                1 + (N - df + 0.5) / (df + 0.5)
            )

            tf_component = (
                tf * (k1 + 1)
                / (tf + k1 * length_factor)
            )

            score += idf * tf_component

        scores[doc_id] = score

    return sorted(
        scores.items(),
        key=lambda item: item[1],
        reverse=True,
    )


results = bm25_search(
    documents,
    "python machine learning",
)

for doc_id, score in results:
    print(doc_id, round(score, 3))
```

Expected output:

```text
A 2.584
D 1.555
B 0.94
C 0.895
E 0.0
```

### How to remember the implementation

There are five major operations:

1. Count the documents and calculate average length.
2. Calculate how many documents contain each query word.
3. Count the query word occurrences in the current document.
4. Combine rarity, frequency saturation, and length normalisation.
5. Add the contributions and sort.

The program deliberately uses a very basic tokenizer.

Real systems need substantially better text analysis, Unicode handling, efficient indexes, and support for different languages.

This implementation also treats repeated query terms as a single term. Some BM25 formulations and engines account for query-term frequency explicitly.

---

## Part Two: The BM25 Family and Its Variants

The original BM25 formula is not the end of the story.

Researchers discovered limitations and proposed extensions.

Some variants focus on document length, others on document structure, and others on better parameter adaptation.

Let's examine the most useful ones.

## 14. BM11 and BM15: Two Special Cases of BM25

Remember the length-normalisation parameter $b$?

$$
L=1-b+b\frac{|D|}{avgdl}
$$

Two historical variants correspond to the extreme values of $b$.

### BM15: Ignore document length

Set:

$$
b=0
$$

Then:

$$
BM15(D,Q)=
\sum_{t\in Q}
IDF(t)
\frac{f(t,D)(k_1+1)}
{f(t,D)+k_1}
$$

The length factor disappears.

The system rewards term frequency, but does not adjust for document length.

This is useful as a conceptual baseline when we want to understand the effect of normalisation.

### BM11: Full document-length normalisation

Set:

$$
b=1
$$

Then:

$$
BM11(D,Q)=
\sum_{t\in Q}
IDF(t)
\frac{f(t,D)(k_1+1)}
{f(t,D)+k_1\frac{|D|}{avgdl}}
$$

Now the length factor depends fully on document length relative to the average.

### Where does BM25 fit?

BM25 allows $b$ to take an intermediate value, such as 0.75.

This gives us a flexible compromise.

**Memory trick:**

BM15 ignores length. BM11 fully accounts for length. BM25 provides a tunable balance.

---

## 15. BM25F: When Document Fields Matter

Imagine a job-search engine.

A user searches:

"Android Engineer"

Compare two job listings:

**Job A**

Title: Android Engineer

Description: We are hiring a mobile developer.

**Job B**

Title: Technical Support Analyst

Description: Our company works with Android devices. Engineers support our Android products...

Both contain the search terms.

But a match in the job title is probably more meaningful than a match buried inside the description.

Standard BM25 applied to one merged text field does not inherently distinguish those locations.

### BM25F solves this problem

The F stands for **fields**.

It extends BM25 to account for separately weighted document fields.

For example:

| Field | Example weight |
|---|---:|
| Job title | 5 |
| Skills | 3 |
| Description | 1 |

These weights are illustrative tuning choices, not universal recommendations.

BM25F can also use separate length-normalisation settings for each field.

### Conceptual formula

First calculate a combined, length-adjusted frequency:

$$
F(t,D)=
\sum_j
w_j
\frac{f_j(t,D)}
{1-b_j+b_j\frac{|D_j|}{avgdl_j}}
$$

Where $j$ represents a document field.

Then apply saturation:

$$
BM25F(D,Q)=
\sum_{t\in Q}
IDF(t)
\frac{(k_1+1)F(t,D)}
{k_1+F(t,D)}
$$

This is a representative BM25F formulation; exact details can vary across implementations.

The key idea is that field frequencies are weighted and combined before the nonlinear saturation function.

That is different from simply calculating independent BM25 scores for the title and body and adding them.

### When is BM25F useful?

It is especially relevant when documents have structure, such as:

- E-commerce product titles, descriptions, and categories.
- Job titles, required skills, and descriptions.
- News headlines, summaries, and article bodies.
- Knowledge-base titles, sections, and content.

**Memory trick:** BM25F asks not only *how many times*, but also *where* the word appears.

---

## 16. BM25+: Preventing Excessive Penalties for Long Documents

BM25 has a subtle weakness.

Imagine an extremely long document containing a relevant query term.

As document length grows, its length-adjusted frequency contribution can become very small.

In some cases, the document may be penalised more heavily than desirable.

BM25+ was proposed to address this problem through a lower-bounding adjustment.

### The idea behind BM25+

If a document contains a query term, its term-frequency contribution should receive a minimum positive bonus rather than tending arbitrarily close to zero as length increases.

A common BM25+ term contribution is:

$$
Score_+(t,D)=
IDF(t)\left[
\frac{f(t,D)(k_1+1)}
{f(t,D)+k_1L}
+\delta
\right]
$$

for terms present in the document.

Here:

$$
L=1-b+b\frac{|D|}{avgdl}
$$

And:

$$
\delta>0
$$

is an additional tuning parameter.

If the term is absent, the term's contribution should be zero under the usual presence-gated formulation.

### Intuition

Original BM25:

"A very long document may receive very little credit for one matching word."

BM25+:

"Give the document a small minimum reward because the word is genuinely present."

### Why does the bonus help?

As document length becomes very large, the ordinary BM25 frequency component can approach zero.

The additional $\delta$ term maintains a positive lower bound for the matching term's contribution.

This can help reduce excessive length penalties.

A common experimental setting is $\delta=1$, although it should be evaluated for the collection.

### Implementation caution

Some published formulas and software implementations differ in how the bonus is handled for absent terms.

If a program adds the same $\delta$-based bonus to every document, including documents without the word, that bonus may become a constant across documents rather than providing the intended distinction.

Therefore, when comparing BM25+ implementations, check both their IDF formulas and how they handle zero term frequency.

**Memory trick:** BM25+ gives matching terms an extra floor of credit.

---

## 17. BM25L: Another Solution for Very Long Documents

BM25L also addresses excessive penalisation of long documents.

But it modifies the term-frequency function differently.

Instead of simply adding a bonus after the conventional BM25 frequency component, BM25L works with length-normalised term frequency and adjusts the saturation behaviour.

Start with:

$$
L=1-b+b\frac{|D|}{avgdl}
$$

Define:

$$
c=\frac{f(t,D)}{L}
$$

Then a common BM25L frequency component is:

$$
TF_L=
\frac{(k_1+1)(c+\delta)}
{k_1+c+\delta}
$$

for a matching term.

The actual document score multiplies this contribution by the chosen IDF.

As with BM25+, implementation conventions matter, including how absent terms and IDF smoothing are treated.

### What's the difference between BM25+ and BM25L?

BM25+ adds a correction to the conventional term-frequency component.

BM25L modifies the normalised-frequency saturation calculation itself.

Both aim to prevent matching terms in long documents from becoming unfairly weak evidence.

But they are not mathematically identical, and neither is automatically superior across all datasets.

### When should you consider them?

If your corpus contains documents with dramatically different lengths—such as short FAQ entries alongside very long reports—BM25L and BM25+ are worth testing.

However, it is often better to first examine document processing and chunking than immediately replace the ranking formula.

**Memory trick:** BM25L modifies how length-normalised frequency earns credit. BM25+ adds a floor to matching-term credit.

---

## 18. BM25-Adpt: Different Words, Different Saturation Behaviour

Standard BM25 uses one $k_1$ value across terms.

But perhaps different words should not saturate at exactly the same rate.

Consider:

"the", "python", and "exception".

Their statistical distributions across documents may differ considerably.

BM25-Adpt (adaptive BM25) investigates using term-specific saturation parameters.

Instead of one global $k_1$:

$$
k_1
$$

we have:

$$
k_1(t)
$$

for each term $t$.

Conceptually:

$$
TF_{\text{adaptive}}=
\frac{f(t,D)(k_1(t)+1)}
{f(t,D)+k_1(t)L}
$$

The term-specific parameter is estimated from collection statistics using an information-gain-based method.

### Why might this help?

Different terms have different patterns of repetition.

For some terms, repeated occurrences may provide little additional evidence.

For others, repetition may remain useful for longer.

Adaptive saturation attempts to reflect these differences.

### Why isn't it always used?

It adds statistical estimation and implementation complexity.

Experimental results do not establish that it universally outperforms standard BM25.

For many applications, a well-configured BM25 baseline is a sensible starting point.

---

## 19. BM25 Variants Compared

Here is the revision table worth keeping.

| Variant | Main difference | Mental model |
|---|---|---|
| BM15 | $b=0$ | Ignore length |
| BM11 | $b=1$ | Fully normalise length |
| BM25 | Tunable length and saturation | Balanced lexical ranking |
| BM25F | Field-specific weights and length treatment | Where did the word appear? |
| BM25+ | Adds a matching-term lower-bound bonus | Don't under-reward long documents |
| BM25L | Modifies length-normalised TF saturation | Adjust how long documents earn credit |
| BM25-Adpt | Term-specific saturation parameter | Different words can behave differently |

A practical warning: the name of a variant does not uniquely specify every IDF convention, preprocessing choice, or implementation detail.

A 2020 reproducibility study, *Which BM25 Do You Mean?*, compared several formulations and found that their differences in retrieval effectiveness were generally small in its evaluated collections.

This is a reminder to benchmark variants rather than assuming that a more complicated formula must be better.

---

## Part Three: BM25 in Modern Search and AI

## 20. BM25 vs TF-IDF vs Semantic Search

BM25 is not the only way to rank documents.

Understanding the alternatives helps explain where it fits.

### TF-IDF

TF-IDF combines term frequency with inverse document frequency.

The simple intuition is:

$$
TFIDF(t,D)=TF(t,D)\times IDF(t)
$$

Actual TF-IDF systems can use log-scaled term frequency, vector normalisation, and other weighting choices.

BM25 improves the classic frequency-based ranking idea with a specific saturation function and explicit document-length normalisation.

### Query likelihood language models

A query likelihood approach asks:

**How likely is this document's language model to generate the search query?**

Conceptually:

$$
P(Q\mid D)
$$

This is not the same as directly calculating the probability that a document is relevant.

Language-model retrieval approaches use smoothing because many query terms may be absent from individual documents.

### Divergence From Randomness (DFR)

DFR evaluates how surprising or informative term occurrences are compared with an assumed random distribution.

It is another family of statistical lexical retrieval models.

### Dense vector search

Dense retrieval converts queries and documents into embeddings.

These vectors represent information learned by an embedding model.

The system retrieves documents based on vector similarity.

This makes it possible to find semantically related text even when the query words are absent.

For example:

Query: "cheap automobile"

Document: "affordable car"

A dense embedding model may consider them highly similar.

Ordinary BM25 without synonym expansion may fail to connect them.

### SPLADE and learned sparse retrieval

There is also an interesting middle ground.

Models such as SPLADE use neural networks to produce sparse, weighted representations over vocabulary terms.

They retain sparse lexical-style retrieval while learning term expansion and weighting.

Unlike traditional BM25, the term weights come from a trained model rather than only a hand-designed statistical formula.

### Quick comparison

| Method | Main strength | Main limitation |
|---|---|---|
| Boolean search | Exact inclusion and exclusion rules | No inherent graded ranking |
| TF-IDF | Simple lexical relevance baseline | Conventional forms lack BM25's saturation behaviour |
| BM25 | Strong statistical keyword ranking | Limited semantic understanding |
| Query likelihood | Probabilistic query generation model | Requires suitable smoothing and modelling |
| DFR | Alternative statistical term weighting | Behaviour depends on chosen model |
| Dense retrieval | Semantic similarity | May miss or blur exact identifiers |
| SPLADE | Learned sparse retrieval | Requires neural inference or precomputed weights |

---

## 21. Why BM25 Still Matters in the Age of LLMs

Modern language models can understand complex natural-language queries.

So why do we still need an algorithm developed decades ago?

Because **understanding meaning and finding exact evidence are different problems**.

Imagine searching a company's technical documentation for:

`SSLHandshakeException`

A semantic embedding model might retrieve several articles about networking, certificate validation, TLS, and authentication.

Those articles may be related, but not necessarily the ones containing the exact exception.

BM25 can strongly reward exact occurrences of `SSLHandshakeException`, assuming the tokenisation preserves a searchable representation of that identifier.

The same applies to:

- API method names.
- Stack traces.
- Product identifiers.
- Error codes.
- Configuration keys.
- Database column names.
- Specific legal references.

Lexical search is particularly useful when the exact form of a term matters.

On the other hand, consider:

"Why does my app stop working when the screen turns off?"

A useful document might discuss Doze mode, background execution limits, or power management.

It might never contain the words "screen turns off".

Semantic retrieval can help bridge that vocabulary gap.

These approaches complement one another.

---

## 22. Hybrid Search: Combining BM25 and Vector Search

A common modern architecture uses both BM25 and dense retrieval.

This is called **hybrid search**.

Imagine a user asks:

"Why is my Android app losing its WebSocket connection in the background?"

### BM25 retrieves lexical matches

It may retrieve documents discussing:

- Android.
- WebSocket.
- Background connections.
- Connection termination.

### Vector search retrieves semantic matches

It may retrieve documents discussing:

- Doze mode.
- Network restrictions.
- Foreground services.
- Operating-system lifecycle behaviour.

Even when the exact query terms do not appear, semantic similarity can help find relevant material.

### How do we combine the results?

One popular technique is **Reciprocal Rank Fusion (RRF)**.

Instead of directly combining BM25 and vector similarity scores, RRF uses the rank positions of documents.

Its formula is:

$$
RRF(D)=
\sum_{r\in R}
\frac{1}{k+rank_r(D)}
$$

Where:

- $R$: The sets of ranked search results.
- $rank_r(D)$: The position of document $D$ in one result list.
- $k$: A smoothing constant, often 60.

This $k$ is unrelated to BM25's $k_1$.

### Simple example

Suppose:

| Document | BM25 rank | Vector rank |
|---|---:|---:|
| A | 1 | 10 |
| B | 3 | 2 |
| C | 8 | 1 |

Using $k=60$:

$$
RRF(A)=\frac{1}{61}+\frac{1}{70}\approx0.0307
$$

$$
RRF(B)=\frac{1}{63}+\frac{1}{62}\approx0.0320
$$

$$
RRF(C)=\frac{1}{68}+\frac{1}{61}\approx0.0311
$$

Document B wins because it ranks well in both result lists.

This is a useful illustration of how hybrid search combines complementary evidence.

### Why not just add BM25 and vector scores?

Because their raw scores are not necessarily on comparable scales.

A BM25 score of 7 and an embedding similarity of 0.8 do not represent directly comparable quantities.

RRF avoids this issue by combining rankings rather than raw scores.

Weighted score fusion is also possible, but generally requires careful normalisation and evaluation.

### What comes after hybrid retrieval?

A modern retrieval pipeline may look like this:

**User query → BM25 retrieval + vector retrieval → rank fusion → reranker → top documents → LLM**

The reranker could be a cross-encoder or another model that evaluates each query-document pair more deeply.

BM25 helps find candidates efficiently; a more expensive reranker can then improve the ordering of a smaller candidate set.

---

## 23. BM25 in Retrieval-Augmented Generation (RAG)

RAG systems retrieve external information and give it to a language model to help generate a grounded response.

BM25 can serve as one of the retrievers.

Imagine building an assistant over a company's engineering knowledge base.

The documents might contain:

- Architecture decisions.
- Internal API documentation.
- Incident reports.
- Technical troubleshooting guides.
- Code examples.
- Engineering standards.

A user asks:

"Why does this particular certificate validation rule fail?"

BM25 can retrieve documents containing the exact rule name.

Vector search can find related explanations about certificate chains, trust anchors, and validation behaviour.

The retrieved passages are then provided to the LLM.

### Document chunking matters

In RAG, we often split long documents into smaller chunks.

This interacts with BM25 because BM25 explicitly uses document length.

Suppose a technical report contains 10,000 words.

If we split it into 50 chunks, the retrieval engine now sees 50 shorter searchable units instead of one long document.

That changes:

- Document lengths.
- Average document length.
- Document frequency statistics.
- The distribution of matching terms.
- Which passages can be retrieved independently.

Overlapping chunks may also duplicate terms and distort collection statistics.

Therefore, **chunking is not just a context-window decision; it also changes retrieval behaviour.**

### A practical rule

Use BM25 when exact terminology is important.

Use dense retrieval when semantic similarity matters.

Try hybrid search when you need both.

But do not automatically assume that hybrid search will always outperform a well-tuned BM25 system.

Evaluate it against real user queries.

---

## 24. Practical BM25 Tuning

There are two important BM25 parameters:

$$
k_1,\qquad b
$$

### Tune $k_1$ when repetition matters

If documents containing repeated query terms should receive more credit, consider testing a larger $k_1$.

If a single occurrence is already strong enough evidence, test a smaller $k_1$.

A common starting value is around 1.2.

### Tune $b$ when document lengths vary

If your documents have similar lengths, document-length normalisation may have limited impact.

If document lengths vary significantly, $b$ can become important.

A common starting value is 0.75.

But the appropriate setting depends on the collection.

For example, a search index containing short product titles may behave differently from a knowledge base containing entire reports.

### Don't tune blindly

A practical experimentation process is:

1. Create a representative set of real search queries.
2. Identify which documents are relevant to each query.
3. Establish a BM25 baseline.
4. Test alternative parameters and variants.
5. Compare ranking metrics on held-out queries.
6. Check latency and computational cost.
7. Keep the simplest configuration that reliably meets the retrieval objectives.

### Which metrics should we use?

**Precision@K:** What fraction of the top K results are relevant?

**Recall@K:** How much of the known relevant material appears within the top K?

**MRR (Mean Reciprocal Rank):** How early does the first relevant document appear, averaged across queries?

**MAP (Mean Average Precision):** How effectively are relevant documents ranked across multiple queries?

**NDCG@K (Normalised Discounted Cumulative Gain):** How good is the ordering when documents can have different relevance grades?

For RAG, Recall@K is particularly valuable when we need relevant evidence to be present in the retrieved context.

However, retrieval quality alone does not guarantee answer quality.

The final generated answer should also be evaluated for correctness, grounding, and completeness.

---

## 25. Common Misconceptions and Failure Cases

### Misconception 1: BM25 understands the meaning of text

It does not.

BM25 uses matching terms and corpus statistics.

Semantic understanding generally requires an additional mechanism such as embeddings, synonym expansion, or neural reranking.

### Misconception 2: More occurrences always make a document rank higher

Not necessarily.

Repeated occurrences increase that term's contribution when other factors remain fixed, but ranking also depends on term rarity, document length, and matches to other query terms.

### Misconception 3: A rare word is always important

Rarity measures discrimination, not relevance.

A misspelled or irrelevant term can be rare.

### Misconception 4: BM25 measures word density

Not directly.

BM25 combines document length and term frequency through a nonlinear saturation formula.

### Misconception 5: BM25 scores are probabilities

No.

They are ranking scores derived from a probabilistic retrieval tradition.

### Misconception 6: Every implementation of BM25 produces the same score

No.

IDF definitions, tokenisation, normalisation, field handling, and implementation choices can differ.

### Misconception 7: BM25 is obsolete because vector search exists

No.

BM25 remains a useful lexical retrieval baseline and is often complementary to dense retrieval.

### Misconception 8: BM25 solves exact phrase matching

Not by itself.

Standard BM25's bag-of-words scoring does not inherently account for term order or proximity.

For example:

"dog bites man"

and

"man bites dog"

contain the same query terms and counts.

A basic BM25 scorer can assign them the same score if their lengths and other statistics match.

Phrase queries, proximity scoring, positional indexes, or other ranking signals are needed to distinguish such cases.

---

## 26. A Decision Guide: Which BM25 Variant Should You Try?

**Starting a new lexical search system?**

Start with standard BM25 and sensible text processing.

**Documents have multiple meaningful fields?**

Investigate BM25F or field-aware search configurations.

**Your corpus contains extremely long documents and short documents together?**

Benchmark BM25 against BM25L or BM25+, and examine whether splitting documents into appropriate searchable units improves retrieval.

**You want term-specific frequency behaviour?**

BM25-Adpt is an advanced research direction worth understanding, although it is rarely the first optimisation to attempt.

**Your users ask natural-language questions that don't match document wording?**

Consider adding semantic retrieval rather than only changing BM25 variants.

**Your users search for exact identifiers and descriptive natural language?**

Hybrid BM25 plus vector retrieval is a strong candidate to evaluate.

The central principle is:

**Choose the retrieval model based on the failure mode you are trying to solve, not on the complexity of its name.**

---

## Part Four: The Revision Guide

## 27. The Entire BM25 Formula, Revisited

Let's return to where we started.

$$
\boxed{
BM25(D,Q)=
\sum_{t\in Q}
IDF(t)
\frac{f(t,D)(k_1+1)}
{f(t,D)+k_1\left(1-b+b\frac{|D|}{avgdl}\right)}
}
$$

Read this equation from left to right:

**For every query word:**

1. Find how rare the word is across the documents.
2. Count how frequently it appears in the current document.
3. Reduce the marginal reward from repeated occurrences.
4. Adjust that evidence for document length.
5. Multiply the adjusted frequency by word rarity.
6. Add up the contributions of all query words.

That's the complete scoring idea.

### The six symbols to remember

| Symbol | Remember it as |
|---|---|
| $f$ | Frequency: How often? |
| $IDF$ | Rarity: How special? |
| $\lvert D\rvert$ | Document length: How big? |
| $avgdl$ | Average book size |
| $k_1$ | Repetition-control knob |
| $b$ | Document-size fairness knob |

### Formula behaviour at a glance

| Change | What generally happens? |
|---|---|
| Increase term frequency, hold length fixed | Term contribution increases with diminishing returns |
| Increase document length, hold frequency fixed | Term contribution decreases if $b>0$ |
| Make a query term rarer in the corpus | Its IDF increases |
| Increase $k_1$ | Repeated occurrences matter more |
| Decrease $k_1$ | Frequency saturates faster |
| Increase $b$ | Length normalisation becomes stronger |
| Set $b=0$ | Length normalisation disappears |
| Remove a query term from the document | That term contributes zero in standard BM25 |

---

## 28. One-Minute Revision

If I had only one minute to revise BM25, this is what I would want to remember.

**BM25 stands for Best Matching 25.** It is a lexical ranking function that emerged from probabilistic information retrieval research associated with the Okapi search system in the 1990s.

It evaluates how strongly a document matches a query using three key signals:

**Term Frequency (TF):** How many times does the query word appear? More occurrences help, but with diminishing returns.

**Inverse Document Frequency (IDF):** How rare is the query word across the collection? Rare terms generally carry greater distinguishing power.

**Document-Length Normalisation:** How long is the document compared with the average document? Length adjustment prevents long documents from receiving an automatic advantage.

The parameter $k_1$ controls term-frequency saturation, while $b$ controls length normalisation.

The final document score is the sum of the weighted contributions from query terms.

BM25 is rooted in probabilistic relevance modelling, but its scores are not probabilities.

Important variants include BM11, BM15, BM25F, BM25+, BM25L, and BM25-Adpt.

Modern retrieval systems often combine BM25 with vector search through hybrid retrieval, sometimes using Reciprocal Rank Fusion to merge ranked results.

---

## 29. Test Your Understanding

Before closing this article, try answering these questions without looking at the explanations.

**Question 1:** Why isn't counting matching words enough to rank documents?

**Question 2:** What problem does term-frequency saturation solve?

**Question 3:** Why does BM25 assign more weight to a rare term?

**Question 4:** Two documents have equal term frequency, but different lengths. Which one usually receives the higher contribution when $b>0$?

**Question 5:** What happens when $b=0$?

**Question 6:** What happens when $k_1=0$?

**Question 7:** Why is BM25 called probabilistic if it doesn't output relevance probabilities?

**Question 8:** What distinguishes BM25F from standard BM25?

**Question 9:** What problem are BM25L and BM25+ designed to address?

**Question 10:** Why might a RAG system benefit from combining BM25 with vector search?

### Answers

1. Because raw counts ignore word rarity, document length, and diminishing returns from repetition.
2. It prevents repeated occurrences from receiving unlimited rewards.
3. Because observing a word that appears in few documents usually narrows the possible matches more effectively.
4. The shorter document, assuming other scoring factors are equal.
5. Document-length normalisation is disabled.
6. Each present query term receives a frequency multiplier of 1, regardless of how often it appears.
7. Because its theoretical origins are in probabilistic relevance modelling; the implemented score is a ranking approximation.
8. BM25F accounts for structured document fields and their different weights.
9. They address excessive penalties for relevant terms appearing in long documents.
10. BM25 helps find exact keyword matches, while vector search can find semantically related content without matching vocabulary.

---

## 30. The Final Mental Model

Return to our library.

You ask for:

"A story about a dragon breathing fire."

The librarian examines every candidate book with three simple questions:

**How many times does each important word appear?**

**How special is each word compared with words in other books?**

**How big is this book compared with an average book?**

The librarian combines those answers into a score.

Then the books are sorted from highest to lowest.

The clever part is not just counting words.

It's recognising that **repetition has diminishing value, rare words often provide stronger evidence, and documents of different lengths deserve fair treatment.**

That's what makes BM25 effective.

And that's why an algorithm developed through research decades ago continues to play an important role in modern search and AI systems.

**The sentence to remember forever:**

> BM25 ranks documents by rewarding matching words, valuing rare terms, reducing the benefit of endless repetition, and adjusting for document length.

---

## References and Further Reading

The historical and mathematical details in this article draw on the following research and implementation references:

1. **Robertson, S., & Walker, S. (1994).** *Some Simple Effective Approximations to the 2-Poisson Model for Probabilistic Weighted Retrieval.* SIGIR. [Bibliographic record](https://dblp.org/rec/conf/sigir/RobertsonW94.html).

2. **Robertson, S., & Zaragoza, H. (2009).** *The Probabilistic Relevance Framework: BM25 and Beyond.* Foundations and Trends in Information Retrieval. [DOI](https://doi.org/10.1561/1500000019).

3. **Robertson, S., Zaragoza, H., & Taylor, M. (2004).** *Simple BM25 Extension to Multiple Weighted Fields.* CIKM. [DOI](https://doi.org/10.1145/1031171.1031181).

4. **Lv, Y., & Zhai, C. (2011).** *Lower-Bounding Term Frequency Normalization.* CIKM. [DOI](https://doi.org/10.1145/2063576.2063584).

5. **Kamphuis et al. (2020).** *Which BM25 Do You Mean? A Large-Scale Reproducibility Study of Scoring Variants.* [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7148026/).

6. **Apache Lucene.** [BM25Similarity documentation](https://lucene.apache.org/core/9_12_0/core/org/apache/lucene/search/similarities/BM25Similarity.html). Useful for understanding production IDF conventions, default parameters, and field-length statistics.

7. **Elasticsearch.** [Similarity settings documentation](https://www.elastic.co/docs/reference/elasticsearch/index-settings/similarity). Useful for practical ranking configuration.

8. **Rank-BM25.** [Python implementations of BM25, BM25L, and BM25+](https://github.com/dorianbrown/rank_bm25). Useful for experimenting with variants.

9. **Elasticsearch.** [Reciprocal Rank Fusion documentation](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion). Useful for understanding BM25 and vector-search fusion.
