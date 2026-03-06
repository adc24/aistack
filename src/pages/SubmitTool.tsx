import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Upload, Loader2, Globe, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { CATEGORIES, CATEGORY_ICONS, AITool } from "@/data/tools";
import { domainToName, suggestCategories } from "@/hooks/useToolsStore";
import { toast } from "sonner";

interface SubmitToolPageProps {
  onSubmit: (tool: Omit<AITool, "id" | "rating" | "votes" | "visits" | "dateAdded" | "domain">) => { success: boolean; message: string };
}

const SubmitToolPage = ({ onSubmit }: SubmitToolPageProps) => {
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [nameAuto, setNameAuto] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [categoriesAuto, setCategoriesAuto] = useState(true);
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [logo, setLogo] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Auto-fill name, categories, and logo from URL
  useEffect(() => {
    if (!url) return;
    let parsed: URL;
    try {
      parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    } catch {
      return;
    }

    const domain = parsed.hostname.replace("www.", "");

    if (nameAuto) {
      setName(domainToName(domain));
    }

    if (categoriesAuto) {
      const suggested = suggestCategories(domain);
      setCategories(suggested);
    }

    // Auto-generate favicon as logo
    if (!logo) {
      setLogo(`https://www.google.com/s2/favicons?domain=${domain}&sz=128`);
    }
  }, [url, nameAuto, categoriesAuto]);

  const toggleCategory = (cat: string) => {
    setCategoriesAuto(false);
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!url) {
      toast.error("Please enter a website URL.");
      return;
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url.startsWith("http") ? url : `https://${url}`);
    } catch {
      toast.error("Please enter a valid URL.");
      return;
    }

    const finalUrl = parsedUrl.toString();
    const finalName = name || domainToName(parsedUrl.hostname.replace("www.", ""));
    const finalCategories = categories.length > 0 ? categories : ["AI Productivity Tools"];

    setIsProcessing(true);

    setTimeout(() => {
      const result = onSubmit({
        name: finalName,
        url: finalUrl,
        categories: finalCategories,
        description: description || `${finalName} — an AI-powered tool.`,
        tags: tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
        logo: logo || "",
      });

      if (result.success) {
        toast.success(result.message);
        setUrl("");
        setName("");
        setNameAuto(true);
        setCategories([]);
        setCategoriesAuto(true);
        setDescription("");
        setTags("");
        setLogo("");
      } else {
        toast.error(result.message);
      }
      setIsProcessing(false);
    }, 400);
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to tools
        </Link>

        <div className="rounded-2xl border bg-card p-8 card-shadow animate-fade-in">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Submit an AI Tool</h1>
            <p className="mt-2 text-muted-foreground">
              Just paste the URL — we'll auto-fill the rest.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* URL — only mandatory field */}
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground">
                <Globe className="h-4 w-4 text-primary" />
                Website URL <span className="text-destructive">*</span>
              </label>
              <Input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="text-base"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Paste the tool's website URL and we'll auto-detect name & categories
              </p>
            </div>

            {/* Auto-filled name */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">
                  Tool Name {nameAuto && name && (
                    <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      <Sparkles className="h-3 w-3" /> Auto-detected
                    </span>
                  )}
                </label>
              </div>
              <Input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setNameAuto(false);
                }}
                placeholder="Auto-filled from URL or enter manually"
              />
            </div>

            {/* Multi-category selection */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">
                  Categories {categoriesAuto && categories.length > 0 && (
                    <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      <Sparkles className="h-3 w-3" /> Auto-suggested
                    </span>
                  )}
                </label>
                <span className="text-xs text-muted-foreground">Select all that apply</span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CATEGORIES.map((cat) => (
                  <label
                    key={cat}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-all ${
                      categories.includes(cat)
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    <Checkbox
                      checked={categories.includes(cat)}
                      onCheckedChange={() => toggleCategory(cat)}
                    />
                    <span className="text-base">{CATEGORY_ICONS[cat]}</span>
                    <span className="text-sm font-medium text-foreground">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Optional fields */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Short Description</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe what this AI tool does... (optional)"
                rows={3}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Tags (comma separated)</label>
              <Input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g. chatbot, writing, productivity"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Logo URL</label>
              <div className="flex items-center gap-3">
                <Input
                  value={logo}
                  onChange={(e) => setLogo(e.target.value)}
                  placeholder="Auto-fetched or enter custom URL"
                />
                {logo && (
                  <img src={logo} alt="Preview" className="h-10 w-10 rounded-lg bg-secondary object-contain" />
                )}
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full gap-2" disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4" />
                  Submit Tool
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitToolPage;
