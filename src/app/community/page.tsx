"use client";

import { useState, useEffect } from "react";
import { useMutation, useQuery, gql } from "@apollo/client";
import { Heart, MessageCircle, Share2, PenSquare, Send } from "lucide-react";
import { Footer } from "@/components/layout/Footer";

const GET_POSTS = gql`
  query GetPosts {
    posts {
      _id
      authorName
      content
      restaurantTag
      likes
      comments
      createdAt
    }
  }
`;

const CREATE_POST = gql`
  mutation CreatePost($authorId: String!, $authorName: String!, $content: String!, $restaurantTag: String) {
    createPost(authorId: $authorId, authorName: $authorName, content: $content, restaurantTag: $restaurantTag) {
      _id
      authorName
      content
      likes
      comments
      createdAt
    }
  }
`;

const LIKE_POST = gql`
  mutation LikePost($id: ID!) {
    likePost(id: $id) {
      _id
      likes
    }
  }
`;

const AVATAR_COLORS = [
  "bg-[#FFF0E8] text-[#C43A00]",
  "bg-[#E6F7F0] text-[#006B44]",
  "bg-[#EDF0FF] text-[#3348CC]",
  "bg-[#FFF8E6] text-[#B87200]",
];

export default function CommunityPage() {
  const [content, setContent] = useState("");
  const [restaurantTag, setRestaurantTag] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [user, setUser] = useState<{ _id: string; name: string } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const { data, loading, refetch } = useQuery(GET_POSTS);

  const [createPost, { loading: posting }] = useMutation(CREATE_POST, {
    onCompleted: () => {
      setContent("");
      setRestaurantTag("");
      setShowForm(false);
      refetch();
    },
  });

  const [likePost] = useMutation(LIKE_POST, {
    onCompleted: () => refetch(),
  });

  const handlePost = () => {
    if (!content.trim()) return;
    if (!user) return alert("Please login first");
    createPost({
      variables: {
        authorId: user._id,
        authorName: user.name,
        content: content.trim(),
        restaurantTag: restaurantTag.trim() || null,
      },
    });
  };

  const posts = data?.posts || [];

  return (
    <>
      <div className="max-w-2xl mx-auto px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-[24px] font-medium text-[#1A1A1A] tracking-tight">Food community</h1>
          <button
            className="btn-primary flex items-center gap-2 text-sm"
            onClick={() => setShowForm(!showForm)}
          >
            <PenSquare size={14} /> Write
          </button>
        </div>

        {/* Write box */}
        {showForm ? (
          <div className="bg-white border-[1.5px] border-brand rounded-xl p-4 mb-5 space-y-3">
            <textarea
              className="w-full text-sm text-[#333] border border-[#EEE8E4] rounded-lg px-3 py-2.5 resize-none focus:outline-none focus:border-brand"
              rows={3}
              placeholder="Share your food experience on Tastio..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <input
              className="input text-sm"
              placeholder="Tag a restaurant (optional)"
              value={restaurantTag}
              onChange={(e) => setRestaurantTag(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button
                className="btn-outline text-xs py-1.5 px-3"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button
                className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"
                onClick={handlePost}
                disabled={posting || !content.trim()}
              >
                <Send size={12} /> {posting ? "Posting..." : "Post"}
              </button>
            </div>
          </div>
        ) : (
          <div
            className="flex items-center gap-3 bg-white border-[1.5px] border-[#EEE8E4] rounded-xl px-4 py-3.5 mb-5 cursor-pointer hover:border-brand transition-colors"
            onClick={() => setShowForm(true)}
          >
            <div className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-white text-sm font-medium shrink-0">
              {user ? user.name[0].toUpperCase() : "?"}
            </div>
            <span className="text-sm text-[#CCC] flex-1">
              Share your food experience on Tastio...
            </span>
            <button className="btn-primary text-xs py-1.5 px-3">Post</button>
          </div>
        )}

        {/* Posts */}
        {loading ? (
          <div className="text-center py-12 text-[#CCC] text-sm">Loading posts...</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12 text-[#CCC] text-sm">No posts yet. Be the first!</div>
        ) : (
          <div className="space-y-3">
            {posts.map((post: any, i: number) => (
              <div key={post._id} className="bg-white border-[1.5px] border-[#EEE8E4] rounded-xl p-5">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium shrink-0 ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}>
                    {post.authorName[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1A1A1A]">{post.authorName}</p>
                    <p className="text-[11px] text-[#BBB]">
                      {new Date(post.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                  </div>
                </div>

                {post.restaurantTag && (
                  <span className="inline-block text-[11px] font-medium bg-brand-50 text-brand border border-brand-200 px-2.5 py-0.5 rounded-md mb-2.5">
                    📍 {post.restaurantTag}
                  </span>
                )}

                <p className="text-sm text-[#555] leading-relaxed mb-3.5">{post.content}</p>

                <div className="flex gap-1">
                  <button
                    className="flex items-center gap-1.5 text-[12px] text-[#BBB] px-3 py-1.5 rounded-lg hover:bg-brand-50 hover:text-brand transition-colors"
                    onClick={() => likePost({ variables: { id: post._id } })}
                  >
                    <Heart size={13} /> {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 text-[12px] text-[#BBB] px-3 py-1.5 rounded-lg hover:bg-brand-50 hover:text-brand transition-colors">
                    <MessageCircle size={13} /> {post.comments}
                  </button>
                  <button className="flex items-center gap-1.5 text-[12px] text-[#BBB] px-3 py-1.5 rounded-lg hover:bg-brand-50 hover:text-brand transition-colors">
                    <Share2 size={13} /> Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
