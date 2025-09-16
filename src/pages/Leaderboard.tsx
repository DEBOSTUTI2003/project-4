import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Award, Star, TrendingUp, Users } from 'lucide-react';
import { leaderboardAPI, studentAPI } from '../services/mockData';
import { LeaderboardEntry } from '../types';

const Leaderboard: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState<'week' | 'month' | 'all'>('all');

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        const data = await leaderboardAPI.getLeaderboard();
        setLeaderboard(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load leaderboard:', error);
        setLoading(false);
      }
    };

    loadLeaderboard();
  }, [timeFilter]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-600" />;
      default:
        return (
          <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
            <span className="text-sm font-medium text-gray-600">{rank}</span>
          </div>
        );
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-400 to-yellow-600';
      case 2:
        return 'from-gray-300 to-gray-500';
      case 3:
        return 'from-orange-400 to-orange-600';
      default:
        return 'from-blue-400 to-blue-600';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leaderboard</h1>
          <p className="text-gray-600 mt-1">Track top performing students</p>
        </div>
        <select
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value as any)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-4 sm:mt-0"
        >
          <option value="all">All Time</option>
          <option value="month">This Month</option>
          <option value="week">This Week</option>
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{leaderboard[0]?.studentName || 'N/A'}</div>
              <div className="text-gray-600">Top Performer</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {(leaderboard.reduce((acc, entry) => acc + entry.averageScore, 0) / leaderboard.length).toFixed(1)}%
              </div>
              <div className="text-gray-600">Average Score</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{leaderboard.length}</div>
              <div className="text-gray-600">Participants</div>
            </div>
          </div>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performers</h3>
        <div className="flex items-end justify-center space-x-8">
          {/* 2nd Place */}
          {leaderboard[1] && (
            <div className="text-center">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${getRankBadgeColor(2)} flex items-center justify-center mb-3`}>
                <span className="text-white font-bold text-lg">2</span>
              </div>
              <div className="w-24 h-20 bg-gray-200 rounded-t-lg flex items-center justify-center mb-2">
                <Medal className="w-8 h-8 text-gray-500" />
              </div>
              <p className="font-semibold text-gray-900">{leaderboard[1].studentName}</p>
              <p className="text-sm text-gray-600">{leaderboard[1].totalPoints} pts</p>
              <p className="text-sm text-gray-500">{leaderboard[1].averageScore.toFixed(1)}%</p>
            </div>
          )}

          {/* 1st Place */}
          {leaderboard[0] && (
            <div className="text-center">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${getRankBadgeColor(1)} flex items-center justify-center mb-3`}>
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <div className="w-28 h-28 bg-yellow-100 rounded-t-lg flex items-center justify-center mb-2">
                <Trophy className="w-12 h-12 text-yellow-500" />
              </div>
              <p className="font-semibold text-gray-900 text-lg">{leaderboard[0].studentName}</p>
              <p className="text-gray-600">{leaderboard[0].totalPoints} pts</p>
              <p className="text-gray-500">{leaderboard[0].averageScore.toFixed(1)}%</p>
            </div>
          )}

          {/* 3rd Place */}
          {leaderboard[2] && (
            <div className="text-center">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${getRankBadgeColor(3)} flex items-center justify-center mb-3`}>
                <span className="text-white font-bold text-lg">3</span>
              </div>
              <div className="w-24 h-16 bg-orange-100 rounded-t-lg flex items-center justify-center mb-2">
                <Award className="w-8 h-8 text-orange-500" />
              </div>
              <p className="font-semibold text-gray-900">{leaderboard[2].studentName}</p>
              <p className="text-sm text-gray-600">{leaderboard[2].totalPoints} pts</p>
              <p className="text-sm text-gray-500">{leaderboard[2].averageScore.toFixed(1)}%</p>
            </div>
          )}
        </div>
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Complete Rankings</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rank
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Points
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Average Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quizzes Completed
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {leaderboard.map((entry) => (
                <tr key={entry.studentId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getRankIcon(entry.rank)}
                      <span className="ml-3 text-sm font-medium text-gray-900">
                        #{entry.rank}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`h-10 w-10 rounded-full bg-gradient-to-r ${getRankBadgeColor(entry.rank)} flex items-center justify-center mr-3`}>
                        <span className="text-sm font-medium text-white">
                          {entry.studentName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">{entry.studentName}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-semibold">{entry.totalPoints}</div>
                    <div className="text-sm text-gray-500">points</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-semibold">{entry.averageScore.toFixed(1)}%</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${entry.averageScore}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-semibold">{entry.completedQuizzes}</div>
                    <div className="text-sm text-gray-500">completed</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="text-sm font-medium text-gray-900">
                        {entry.averageScore >= 90 ? 'Excellent' : 
                         entry.averageScore >= 80 ? 'Good' : 
                         entry.averageScore >= 70 ? 'Average' : 'Needs Improvement'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;