import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, Inbox, CheckCheck, MessageSquare, Trash2, Eye, Clock, RefreshCw } from "lucide-react";
import {
  useListInquiries,
  getListInquiriesQueryKey,
  useUpdateInquiry,
  useDeleteInquiry,
  useAdminLogin,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

// ─── helpers ────────────────────────────────────────────────
const TOKEN_KEY = "marble_admin_token";

function getToken() {
  return localStorage.getItem(TOKEN_KEY) ?? "";
}

function setToken(t: string) {
  localStorage.setItem(TOKEN_KEY, t);
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// Inject auth header into every API call
const authHeaders = () => ({
  headers: { Authorization: `Bearer ${getToken()}` },
});

// ─── Login page ─────────────────────────────────────────────
function LoginPage({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const login = useAdminLogin({
    mutation: {
      onSuccess(data) {
        setToken(data.token);
        onSuccess();
      },
      onError() {
        setError("Wrong password. Try again.");
      },
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    login.mutate({ data: { password } });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="glassmorphism p-10 w-full max-w-sm relative"
      >
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary" />

        <p className="text-xs uppercase tracking-[0.3em] text-primary glow-gold mb-2 text-center">
          The Marble Atelier
        </p>
        <h1 className="text-3xl font-serif text-foreground text-center mb-8">Admin Panel</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-background/50 border border-primary/20 p-3 text-foreground focus:outline-none focus:border-primary transition-colors"
              placeholder="Enter admin password"
            />
          </div>

          {error && (
            <p className="text-red-400 text-xs text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={login.isPending}
            className="shine-btn w-full py-3 bg-primary text-primary-foreground uppercase tracking-widest text-sm font-medium disabled:opacity-50"
          >
            {login.isPending ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <p className="text-muted-foreground text-xs text-center mt-6">
          Default password: <span className="text-primary font-mono">marble2024</span>
        </p>
      </motion.div>
    </div>
  );
}

// ─── Status badge ────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; className: string }> = {
    new: { label: "New", className: "bg-primary/20 text-primary border-primary/40" },
    read: { label: "Read", className: "bg-blue-500/20 text-blue-400 border-blue-500/40" },
    replied: { label: "Replied", className: "bg-green-500/20 text-green-400 border-green-500/40" },
  };
  const { label, className } = map[status] ?? map["new"];
  return (
    <span className={`text-[10px] uppercase tracking-widest border px-2 py-0.5 ${className}`}>
      {label}
    </span>
  );
}

// ─── Inquiry card ────────────────────────────────────────────
function InquiryCard({
  inquiry,
  onStatusChange,
  onDelete,
}: {
  inquiry: { id: number; name: string; email: string; message: string; status: string; createdAt: string };
  onStatusChange: (id: number, status: string) => void;
  onDelete: (id: number) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="glassmorphism p-5 relative"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1 flex-wrap">
            <span className="font-serif text-foreground">{inquiry.name}</span>
            <StatusBadge status={inquiry.status} />
          </div>
          <p className="text-xs text-muted-foreground mb-1">{inquiry.email}</p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock size={10} />
            {new Date(inquiry.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 text-muted-foreground hover:text-primary transition-colors"
            title="View message"
          >
            <Eye size={15} />
          </button>
          {inquiry.status === "new" && (
            <button
              onClick={() => onStatusChange(inquiry.id, "read")}
              className="p-2 text-muted-foreground hover:text-blue-400 transition-colors"
              title="Mark as read"
            >
              <MessageSquare size={15} />
            </button>
          )}
          {inquiry.status !== "replied" && (
            <button
              onClick={() => onStatusChange(inquiry.id, "replied")}
              className="p-2 text-muted-foreground hover:text-green-400 transition-colors"
              title="Mark as replied"
            >
              <CheckCheck size={15} />
            </button>
          )}
          <button
            onClick={() => onDelete(inquiry.id)}
            className="p-2 text-muted-foreground hover:text-red-400 transition-colors"
            title="Delete"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-primary/10">
              <p className="text-sm text-foreground/80 font-light leading-relaxed whitespace-pre-wrap">
                {inquiry.message}
              </p>
              <div className="flex gap-3 mt-4">
                <a
                  href={`mailto:${inquiry.email}?subject=Re: Your Inquiry — The Marble Atelier`}
                  className="text-xs uppercase tracking-widest text-primary hover:underline"
                >
                  Reply via Email
                </a>
                <a
                  href={`https://wa.me/918076599772?text=Hi ${encodeURIComponent(inquiry.name)}, thank you for your inquiry.`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs uppercase tracking-widest text-green-400 hover:underline"
                >
                  Reply on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Dashboard ───────────────────────────────────────────────
function Dashboard({ onLogout }: { onLogout: () => void }) {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<"all" | "new" | "read" | "replied">("all");

  const { data: inquiries = [], isLoading, refetch } = useListInquiries({
    query: {
      queryKey: getListInquiriesQueryKey(),
      ...authHeaders(),
    },
  });

  const updateInquiry = useUpdateInquiry({
    mutation: {
      onSuccess() {
        qc.invalidateQueries({ queryKey: getListInquiriesQueryKey() });
      },
    },
  });

  const deleteInquiry = useDeleteInquiry({
    mutation: {
      onSuccess() {
        qc.invalidateQueries({ queryKey: getListInquiriesQueryKey() });
      },
    },
  });

  const handleStatusChange = (id: number, status: string) => {
    updateInquiry.mutate({ id, data: { status }, ...authHeaders() });
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this inquiry?")) {
      deleteInquiry.mutate({ id, ...authHeaders() });
    }
  };

  const filtered = filter === "all" ? inquiries : inquiries.filter((i) => i.status === filter);
  const newCount = inquiries.filter((i) => i.status === "new").length;
  const readCount = inquiries.filter((i) => i.status === "read").length;
  const repliedCount = inquiries.filter((i) => i.status === "replied").length;

  return (
    <div className="min-h-screen bg-background">
      {/* Topbar */}
      <div className="sticky top-0 z-50 glassmorphism border-b border-primary/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Inbox size={18} className="text-primary" />
          <span className="font-serif text-lg text-foreground glow-gold">The Marble Atelier</span>
          <span className="text-muted-foreground text-xs hidden sm:block">— Admin</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            className="p-2 text-muted-foreground hover:text-primary transition-colors"
            title="Refresh"
          >
            <RefreshCw size={15} />
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
          >
            <LogOut size={14} />
            <span className="hidden sm:block">Logout</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10"
        >
          {[
            { label: "Total", value: inquiries.length, color: "text-foreground" },
            { label: "New", value: newCount, color: "text-primary" },
            { label: "Read", value: readCount, color: "text-blue-400" },
            { label: "Replied", value: repliedCount, color: "text-green-400" },
          ].map(({ label, value, color }) => (
            <div key={label} className="glassmorphism p-5 text-center">
              <p className={`text-3xl font-serif font-bold ${color} mb-1`}>{value}</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {(["all", "new", "read", "replied"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
                filter === tab
                  ? "border-primary text-primary bg-primary/10"
                  : "border-primary/20 text-muted-foreground hover:border-primary/50"
              }`}
            >
              {tab}
              {tab === "new" && newCount > 0 && (
                <span className="ml-1.5 bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 text-[9px]">
                  {newCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Inquiry list */}
        {isLoading ? (
          <div className="text-center py-20 text-muted-foreground">
            <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
            <p className="text-xs uppercase tracking-widest">Loading inquiries…</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Inbox size={40} className="text-primary/30 mx-auto mb-4" />
            <p className="text-muted-foreground font-serif text-lg">
              {filter === "all" ? "No inquiries yet" : `No ${filter} inquiries`}
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Customer messages from the contact form will appear here.
            </p>
          </div>
        ) : (
          <motion.div layout className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((inquiry) => (
                <InquiryCard
                  key={inquiry.id}
                  inquiry={inquiry}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// ─── Main admin page ─────────────────────────────────────────
export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    // Verify token presence on mount
    const token = getToken();
    setAuthed(!!token);
    setChecked(true);
  }, []);

  const handleLogout = () => {
    clearToken();
    setAuthed(false);
  };

  if (!checked) return null;
  if (!authed) return <LoginPage onSuccess={() => setAuthed(true)} />;
  return <Dashboard onLogout={handleLogout} />;
}
