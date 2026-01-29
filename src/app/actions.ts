'use server';

import { answerQuestion } from '@/ai/flows/concierge-answers-faqs';
import { getContextualFaqs } from '@/ai/flows/contextual-faq-retrieval';
import { faqs } from '@/lib/faqs';

export async function getConciergeAnswer(question: string, userContext: string) {
  const faqData = faqs.map(faq => `Q: ${faq.question}\nA: ${faq.answer}`).join('\n\n');
  const fullQuestion = `${userContext}\n\nUser question: ${question}`;

  try {
    const result = await answerQuestion({ question: fullQuestion, faqData });
    return result.answer;
  } catch (error) {
    console.error('Error getting answer from AI:', error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
}

export async function fetchContextualFaqs(topic: 'services' | 'booking' | 'rewards') {
    try {
        const result = await getContextualFaqs({ pageTopic: topic });
        
        // The AI might return questions that exist in our FAQ list. Let's find full QA pairs.
        const allFaqs = faqs.filter(faq => faq.topic === topic);
        const relevantFaqs = result.relevantFaqs.map(relevantQuestion => {
            const foundFaq = allFaqs.find(faq => faq.question.toLowerCase().includes(relevantQuestion.toLowerCase().replace('?', '')));
            return foundFaq || { question: relevantQuestion, answer: 'Please contact us for more information on this topic.' };
        }).slice(0, 4); // Limit to 4 for UI purposes

        return relevantFaqs;

    } catch (error) {
        console.error(`Error fetching contextual FAQs for ${topic}:`, error);
        // Fallback to just grabbing the first 4 FAQs for that topic
        return faqs.filter(faq => faq.topic === topic).slice(0, 4);
    }
}
