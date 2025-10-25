"use client";

import Image from "next/image";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sparkles } from "lucide-react";
// Gunakan button Shadcn jika tersedia
import { Button } from "@/components/ui/button";

const globalData = [
  { rank: 1, name: "PlayerA", value: 15449 },
  { rank: 2, name: "PlayerB", value: 13524 },
  { rank: 3, name: "PlayerC", value: 13100 },
];
const playtimeData = [
  { rank: 1, name: "PlayerA", hours: 1050 },
  { rank: 2, name: "PlayerD", hours: 1023 },
  { rank: 3, name: "PlayerZ", hours: 990 },
];
const guildData = [
  { rank: 1, name: "Guild Omega", members: 130 },
  { rank: 2, name: "Guild Alpha", members: 122 },
  { rank: 3, name: "Guild Nova", members: 110 },
];
const expData = [
  { rank: 1, name: "PlayerB", exp: 142145 },
  { rank: 2, name: "PlayerZ", exp: 133990 },
  { rank: 3, name: "PlayerX", exp: 132333 },
];

const RankIcon = ({ rank }: { rank: number }) =>
  rank === 1 ? (
    <span className="inline-block text-lg" title="Juara 1">
      🏅
    </span>
  ) : (
    <span className="inline-block font-bold text-base">{rank}</span>
  );

export default function RankSection() {
  return (
    <section className="relative min-h-[60vh] py-20 overflow-hidden font-['Montserrat']">
      <div className="absolute inset-0 -z-0">
        <Image
          src="/assets/images/bg/sec2-min.jpg"
          alt="Ranking Background"
          fill
          className="object-cover"
          quality={90}
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/85"></div>
      </div>

      <div className="w-[95%] max-w-[1024px] mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center mb-8">
          {/* Badge */}
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4"
          >
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-primary">
              Leaderboards
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold mb-2 text-white">
            Leaderboard & Ranking
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Lihat top player, guild, & playtime. Data update tiap jam.
          </p>
        </div>

        <div className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg overflow-hidden">
          <Tabs defaultValue="global" className="w-full">
            <TabsList className="w-full justify-center bg-black/30 backdrop-blur-sm border-b border-white/5 rounded-none h-auto p-2 gap-2">
              <TabsTrigger
                value="global"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-lg px-6 py-2.5 text-sm font-medium"
              >
                Global
              </TabsTrigger>
              <TabsTrigger
                value="playtime"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-lg px-6 py-2.5 text-sm font-medium"
              >
                Playtime
              </TabsTrigger>
              <TabsTrigger
                value="guild"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-lg px-6 py-2.5 text-sm font-medium"
              >
                Guild
              </TabsTrigger>
              <TabsTrigger
                value="exp"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-lg px-6 py-2.5 text-sm font-medium"
              >
                EXP
              </TabsTrigger>
            </TabsList>

            {/* Tab Content - Global */}
            <TabsContent value="global" className="p-4 sm:p-6">
              <div className="rounded-xl overflow-hidden border border-white/5">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-white/5 border-b border-white/10">
                      <TableHead className="text-gray-300 font-semibold text-xs">
                        Rank
                      </TableHead>
                      <TableHead className="text-gray-300 font-semibold text-xs">
                        Player
                      </TableHead>
                      <TableHead className="text-right text-gray-300 font-semibold text-xs">
                        Points
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {globalData.map((item) => (
                      <TableRow
                        key={item.rank}
                        className="hover:bg-white/10 border-b border-white/10 transition-all"
                      >
                        <TableCell>
                          <RankIcon rank={item.rank} />
                        </TableCell>
                        <TableCell className="font-medium text-white">
                          {item.name}
                        </TableCell>
                        <TableCell className="text-right text-white">
                          {item.value.toLocaleString("en-US")}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            {/* Tab Content - Playtime */}
            <TabsContent value="playtime" className="p-4 sm:p-6">
              <div className="rounded-xl overflow-hidden border border-white/5">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-white/5 border-b border-white/10">
                      <TableHead className="text-gray-300 font-semibold text-xs">
                        Rank
                      </TableHead>
                      <TableHead className="text-gray-300 font-semibold text-xs">
                        Player
                      </TableHead>
                      <TableHead className="text-right text-gray-300 font-semibold text-xs">
                        Total Jam
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {playtimeData.map((item) => (
                      <TableRow
                        key={item.rank}
                        className="hover:bg-white/10 border-b border-white/10 transition-all"
                      >
                        <TableCell>
                          <RankIcon rank={item.rank} />
                        </TableCell>
                        <TableCell className="font-medium text-white">
                          {item.name}
                        </TableCell>
                        <TableCell className="text-right text-white">
                          {item.hours}h
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            {/* Tab Content - Guild */}
            <TabsContent value="guild" className="p-4 sm:p-6">
              <div className="rounded-xl overflow-hidden border border-white/5">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-white/5 border-b border-white/10">
                      <TableHead className="text-gray-300 font-semibold text-xs">
                        Rank
                      </TableHead>
                      <TableHead className="text-gray-300 font-semibold text-xs">
                        Guild
                      </TableHead>
                      <TableHead className="text-right text-gray-300 font-semibold text-xs">
                        Members
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {guildData.map((item) => (
                      <TableRow
                        key={item.rank}
                        className="hover:bg-white/10 border-b border-white/10 transition-all"
                      >
                        <TableCell>
                          <RankIcon rank={item.rank} />
                        </TableCell>
                        <TableCell className="font-medium text-white">
                          {item.name}
                        </TableCell>
                        <TableCell className="text-right text-white">
                          {item.members}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            {/* Tab Content - EXP */}
            <TabsContent value="exp" className="p-4 sm:p-6">
              <div className="rounded-xl overflow-hidden border border-white/5">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-white/5 border-b border-white/10">
                      <TableHead className="text-gray-300 font-semibold text-xs">
                        Rank
                      </TableHead>
                      <TableHead className="text-gray-300 font-semibold text-xs">
                        Player
                      </TableHead>
                      <TableHead className="text-right text-gray-300 font-semibold text-xs">
                        EXP
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {expData.map((item) => (
                      <TableRow
                        key={item.rank}
                        className="hover:bg-white/10 border-b border-white/10 transition-all"
                      >
                        <TableCell>
                          <RankIcon rank={item.rank} />
                        </TableCell>
                        <TableCell className="font-medium text-white">
                          {item.name}
                        </TableCell>
                        <TableCell className="text-right text-white">
                          {item.exp}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
          <div className="flex justify-center py-8">
            <Button
              variant="outline"
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg px-6 py-2 text-white font-medium hover:bg-white/20 transition-all"
              // onClick={() => ...} // Tambah link ke full leaderboard jika ada
            >
              View Full Leaderboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
