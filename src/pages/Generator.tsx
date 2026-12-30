import EnhancedSEOGenerator from "@/components/EnhancedSEOGenerator";
const Generator = () => {
  return <div className="min-h-screen bg-gradient-subtle pt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">AI Product Content Generator</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Enter your product details and let our AI create professional, SEO-optimized content that converts.
          </p>
        </div>
        <EnhancedSEOGenerator />
      </div>
    </div>;
};
export default Generator;