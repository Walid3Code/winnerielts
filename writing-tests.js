/* Writing test list. To add a test: copy one block, change id (letters/numbers only), title and questions.
   status: "available" or "upcoming". Task 1 image: put the picture file next to this file and write its name in "image". */
window.WRITING_TESTS = [
  {
    id: "w1", no: 1, title: "Writing Test 1", status: "available",
    task1: {
      prompt: "The chart below shows the percentage of households in one country that used five different sources of energy for heating in 1990 and in 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      image: "writing-chart-1.svg",
      alt: "Bar chart: percentage of households by heating source in 1990 and 2020. Gas 48 to 41, electricity 12 to 27, oil 25 to 6, coal 10 to 1, renewables 5 to 25."
    },
    task2: {
      prompt: "Some people believe that university education should be free for all students, while others think that students should pay for their own studies.\n\nDiscuss both views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience."
    }
  },
  {
    id: "w2", no: 2, title: "Writing Test 2", status: "available",
    task1: {
      prompt: "The diagrams below show the changes that have taken place at West Park Secondary School since its construction in 1950.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      image: "writing-chart-2.jpg",
      alt: "Three plans of West Park Secondary School, all with a main road along the top. 1950: houses, school, farmland and playground. 1980: car park, science block, school main building, sports field and playground. 2010: a larger car park, science block, school main building, a smaller sports field and playground."
    },
    task2: {
      prompt: "Financial education should be included as a mandatory subject in schools to prepare students for managing money effectively.\n\nTo what extent do you agree or disagree?"
    }
  },
  {
    id: "w3", no: 3, title: "Writing Test 3", status: "available",
    task1: {
      prompt: "The chart below shows the changes that took place in three different areas of crime in New Port city center from 2003 to 2012.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      image: "writing-chart-3.png",
      alt: "Line graph of incidents from 2003 to 2012, approximate values. Burglary rises from 3400 to 3800 in 2004, falls to 1200 in 2008, then stays near 1400. Car theft falls from 2800 to about 2050 in 2006, then rises to 2750. Robbery stays between 500 and 900."
    },
    task2: {
      prompt: "One of the consequences of improved medical care is that people are living longer and life expectancy is increasing.\n\nDo you think the advantages of this development outweigh the disadvantages?"
    }
  }
  ,
  {
    id: "w4", no: 4, title: "Writing Test 4", status: "available",
    task1: {
      prompt: "The diagram below shows the manufacturing process for making sugar from sugar cane.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      image: "writing-chart-4.jpg",
      alt: "Diagram of how sugar is made from sugar cane"
    },
    task2: {
      prompt: "Nowadays, more people travel abroad for tourism than ever before.\n\nDo you think this is a positive or negative development?"
    }
  }
];
