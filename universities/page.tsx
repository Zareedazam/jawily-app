"use client";

import React, { useMemo, useState } from "react";

type Country = "Any" | "UK" | "USA" | "Canada" | "Australia";
type RankRange = "Any" | "Top 50" | "Top 100" | "Top 300";

type University = {
  id: string;
  name: string;
  city: string;
  country: Exclude<Country, "Any">;
  ranking: number;
  established: number;
  verified: boolean;
  rating: number;
  popularCourses: string[];
};

const UNIVERSITIES: University[] = [
  {
    id: "u1",
    name: "University of London",
    city: "London",
    country: "UK",
    ranking: 35,
    established: 1836,
    verified: true,
    rating: 4.7,
    popularCourses: ["Business", "Law", "Data Science"],
  },
  {
    id: "u2",
    name: "University of Manchester",
    city: "Manchester",
    country: "UK",
    ranking: 28,
    established: 1824,
    verified: true,
    rating: 4.6,
    popularCourses: ["Engineering", "MBA", "AI"],
  },
  {
    id: "u3",
    name: "Birmingham City University",
    city: "Birmingham",
    country: "UK",
    ranking: 301,
    established: 1843,
    verified: false,
    rating: 4.2,
    popularCourses: ["Design", "Media", "IT"],
  },
  {
    id: "u4",
    name: "University of Leeds",
    city: "Leeds",
    country: "UK",
    ranking: 75,
    established: 1904,
    verified: true,
    rating: 4.5,
    popularCourses: ["Finance", "Marketing", "Engineering"],
  },
];

function rankLabel(rank: number): Exclude<RankRange, "Any"> {
  if (rank <= 50) return "Top 50";
  if (rank <= 100) return "Top 100";
  return "Top 300";
}

export default function UniversitiesPage() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState<Country>("Any");
  const [rank, setRank] = useState<RankRange>("Any");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    return UNIVERSITIES.filter((u) => {
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q);

      const matchesCountry = country === "Any" ? true : u.country === country;
      const matchesRank = rank === "Any" ? true : rankLabel(u.ranking) === rank;

      return matchesQuery && matchesCountry && matchesRank;
    }).sort((a, b) => {
      if (a.verified !== b.verified) return a.verified ? -1 : 1;
      if (a.ranking !== b.ranking) return a.ranking - b.ranking;
      return b.rating - a.rating;
    });
  }, [query, country, rank]);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* HERO */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Verified universities worldwide
              </div>

              <h1 className="mt-4 text-3xl font-semibold md:text-5xl">
                Explore Top Universities
              </h1>

              <p className="mt-3 text-slate-600 md:text-lg">
                Compare rankings, locations, and popular courses.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white">
                  Get Free Guidance
                </button>
                <button className="rounded-xl border px-5 py-3 text-sm font-medium">
                  Talk to Expert
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 text-sm text-slate-600">
                <span className="rounded-full bg-slate-100 px-3 py-1">
                  Trusted rankings
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1">
                  Verified profiles
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1">
                  Free counselling
                </span>
              </div>
            </div>

            {/* QUICK SEARCH */}
            <div className="w-full md:w-[420px]">
              <div className="rounded-2xl border bg-slate-50 p-5 shadow-sm">
                <div className="text-sm font-medium">Quick Search</div>
                <p className="mt-1 text-sm text-slate-600">
                  University or city name
                </p>

                <div className="mt-4 flex gap-2">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. London, Manchester"
                    className="w-full rounded-xl border bg-white px-4 py-3 text-sm"
                  />
                  <button
                    onClick={() => setQuery("")}
                    className="rounded-xl border bg-white px-4 py-3 text-sm"
                  >
                    Clear
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-600">Country</label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value as Country)}
                      className="rounded-xl border bg-white px-3 py-3 text-sm"
                    >
                      {["Any", "UK", "USA", "Canada", "Australia"].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-600">Ranking</label>
                    <select
                      value={rank}
                      onChange={(e) => setRank(e.target.value as RankRange)}
                      className="rounded-xl border bg-white px-3 py-3 text-sm"
                    >
                      {["Any", "Top 50", "Top 100", "Top 300"].map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button className="mt-4 w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white">
                  Get Shortlist
                </button>
                <p className="mt-2 text-center text-xs text-slate-500">
                  Based on your preferences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-xl font-semibold">Why choose us</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {[
            { t: "Verified Universities", d: "Trusted data only." },
            { t: "Top Rankings", d: "Global benchmarks." },
            { t: "Course Insights", d: "Popular programs." },
            { t: "Free Support", d: "From shortlist to apply." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border p-5">
              <div className="text-sm font-medium">{x.t}</div>
              <div className="mt-1 text-sm text-slate-600">{x.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Available universities</h2>
            <p className="text-sm text-slate-600">
              Showing {results.length} result
              {results.length === 1 ? "" : "s"} (sorted by verified, rank, rating)
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {results.map((u) => (
            <article
              key={u.id}
              className="rounded-2xl border p-5 shadow-sm hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm text-slate-500">
                    {u.city}, {u.country}
                  </div>
                  <h3 className="mt-1 font-semibold">{u.name}</h3>
                </div>
                {u.verified && (
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
                    Verified
                  </span>
                )}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="text-xs text-slate-500">World Rank</div>
                  <div className="font-medium">#{u.ranking}</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="text-xs text-slate-500">Established</div>
                  <div className="font-medium">{u.established}</div>
                </div>
              </div>

              <div className="mt-3 text-sm text-slate-600">
                Popular courses
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {u.popularCourses.slice(0, 3).map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-slate-600">
                  Rating{" "}
                  <span className="font-medium">{u.rating.toFixed(1)}</span>
                </div>
                <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white">
                  View University
                </button>
              </div>
            </article>
          ))}
        </div>

        {results.length === 0 && (
          <div className="mt-8 rounded-2xl border bg-slate-50 p-6">
            <div className="text-sm font-medium">No matches found</div>
            <div className="mt-1 text-sm text-slate-600">
              Try changing filters or search term.
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
