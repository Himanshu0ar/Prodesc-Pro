import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const geminiApiKey = Deno.env.get('GEMINI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

async function generateWithGemini(prompt: string): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          maxOutputTokens: 1000,
          temperature: 0.7,
        }
      }),
    }
  );

  const data = await response.json();
  
  if (!response.ok) {
    console.error('Gemini API error:', data);
    throw new Error(`Gemini API error: ${data.error?.message || 'Unknown error'}`);
  }

  if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
    console.error('Invalid Gemini response:', data);
    throw new Error('Invalid response from Gemini API');
  }

  return data.candidates[0].content.parts[0].text.trim();
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    if (!geminiApiKey) {
      console.error('GEMINI_API_KEY not found in environment variables');
      return new Response(
        JSON.stringify({ error: 'Gemini API key not configured' }), 
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { productName, category, targetAudience, keywords, toneOfVoice, technicalSpecs } = await req.json();

    if (!productName) {
      return new Response(
        JSON.stringify({ error: 'Product name is required' }), 
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Generating SEO content for:', productName);

    // Generate SEO Title
    const titlePrompt = `You are a professional SEO copywriter specializing in e-commerce product optimization. Create a compelling, SEO-optimized product title that:

1. Stays within 50-60 characters for optimal SEO
2. Includes the primary keyword naturally
3. Highlights the main benefit or unique selling point
4. Appeals to the target audience's needs
5. Uses action-oriented language when appropriate

Guidelines:
- Front-load the most important keywords
- Avoid keyword stuffing
- Use power words that drive clicks
- Consider search intent and buyer psychology
- Make it scannable and compelling

Product Details:
- Product Name: ${productName}
- Category: ${category || 'Not specified'}
- Target Audience: ${targetAudience || 'General audience'}
- Keywords: ${keywords || 'Not specified'}
- Tone of Voice: ${toneOfVoice}
- Technical Specs: ${technicalSpecs || 'Not specified'}

Format: Return only the optimized title, no explanations.`;

    console.log('Generating title with Gemini...');
    const generatedTitle = await generateWithGemini(titlePrompt);

    // Generate SEO Description
    const descriptionPrompt = `You are an expert e-commerce copywriter creating product descriptions that convert browsers into buyers. Write a compelling product description that:

STRUCTURE:
1. Opening hook (1-2 sentences) - Address pain point or highlight main benefit
2. Key benefits paragraph (3-4 sentences) - Focus on outcomes, not just features  
3. Use cases/applications (2-3 sentences) - Help customers visualize usage
4. Trust elements (1-2 sentences) - Quality, warranty, satisfaction guarantee

SEO REQUIREMENTS:
- Naturally integrate target keywords (keyword density 1-3%)
- Include semantic keywords and related terms
- Use headers and bullet points for readability
- Optimize for featured snippets with question-based content

CONVERSION OPTIMIZATION:
- Focus on benefits over features (what's in it for them?)
- Address common objections and concerns
- Use social proof and credibility indicators
- Include subtle urgency or scarcity when appropriate
- End with a soft call-to-action

TONE: ${toneOfVoice}, confident, and customer-focused

Length: 150-250 words for optimal SEO and readability.

Product Details:
- Product Name: ${productName}
- Category: ${category || 'Not specified'}
- Target Audience: ${targetAudience || 'General audience'}
- Keywords: ${keywords || 'Not specified'}
- Technical Specs: ${technicalSpecs || 'Not specified'}

Format: Return only the description in paragraph format, no explanations.`;

    console.log('Generating description with Gemini...');
    const generatedDescription = await generateWithGemini(descriptionPrompt);

    // Generate Features List
    const featuresPrompt = `You are a product marketing specialist creating feature lists that highlight customer value. Generate 6-8 key product features that:

STRUCTURE:
- Lead with the benefit, followed by the feature
- Use active voice and compelling language
- Prioritize features by customer importance
- Include quantifiable details when available

FEATURE FORMAT:
"[Benefit] - [Supporting detail/specification]"

GUIDELINES:
1. Focus on outcomes customers care about
2. Use power words that create desire
3. Address different customer motivations (convenience, quality, savings, status)
4. Include technical specs only when they add value
5. Vary feature length for readability (3-12 words each)
6. Avoid marketing fluff - be specific and credible

PSYCHOLOGY:
- Appeal to both rational and emotional decision-making
- Include features that reduce purchase anxiety
- Highlight competitive advantages
- Address common use cases and scenarios

Product Details:
- Product Name: ${productName}
- Category: ${category || 'Not specified'}
- Target Audience: ${targetAudience || 'General audience'}
- Keywords: ${keywords || 'Not specified'}
- Technical Specs: ${technicalSpecs || 'Not specified'}
- Tone of Voice: ${toneOfVoice}

Format: Return as clean bullet points, one feature per line, no additional text. Each line should start with "• ".`;

    console.log('Generating features with Gemini...');
    const featuresText = await generateWithGemini(featuresPrompt);
    const generatedFeatures = featuresText
      .split('\n')
      .map(line => line.replace(/^[•\-\*]\s*/, '').trim())
      .filter(line => line.length > 0);

    const result = {
      title: generatedTitle,
      description: generatedDescription,
      features: generatedFeatures
    };

    console.log('Successfully generated SEO content with Gemini:', result);

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in generate-seo-content function:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message || 'Failed to generate SEO content'
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});