import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, FileQuestion, Clock, BarChart3, PieChart } from 'lucide-react';
import { studentAPI, quizAPI } from '../services/mockData';
import { Student, Quiz } from '../types';

const Analytics: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeFrame, setTimeFrame] = useState<'week' | 'month' | 'quarter'>('month');

  useEffect(() => {
    const loadAnalyticsData = async () => {
      try {
        const [studentsData, quizzesData] = await Promise.all([
          studentAPI.getAll(),
          quizAPI.getAll()
        ]);
        
        setStudents(studentsData);
        setQuizzes(quizzesData);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load analytics data:', error);
        setLoading(false);
      }
    };

    loadAnalyticsData();
  }, []);

  const analytics = {
    totalStudents: students.length,
    activeStudents: students.filter(s => s.status === 'active').length,
    averageScore: students.reduce((acc, s) => acc + s.averageScore, 0) / students.length || 0,
    totalQuizzes: quizzes.length,
    publishedQuizzes: quizzes.filter(q => q.status === 'published').length,
    totalAttempts: quizzes.reduce((acc, q) => acc + q.attempts, 0),
    averageQuizScore: quizzes.reduce((acc, q) => acc + q.averageScore, 0) / quizzes.length || 0,
    completionRate: 85.4 // Mock data
  };

  const performanceDistribution = [
    { range: '90-100%', count: students.filter(s => s.averageScore >= 90).length, color: 'bg-green-500' },
    { range: '80-89%', count: students.filter(s => s.averageScore >= 80 && s.averageScore < 90).length, color: 'bg-blue-500' },
    { range: '70-79%', count: students.filter(s => s.averageScore >= 70 && s.averageScore < 80).length, color: 'bg-yellow-500' },
    { range: '60-69%', count: students.filter(s => s.averageScore >= 60 && s.averageScore < 70).length, color: 'bg-orange-500' },
    { range: 'Below 60%', count: students.filter(s => s.averageScore < 60).length, color: 'bg-red-500' }
  ];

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
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-1">Performance insights and trends</p>
        </div>
        <select
          value={timeFrame}
          onChange={(e) => setTimeFrame(e.target.value as any)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-4 sm:mt-0"
        >
          <option value="week">Last 7 Days</option>
          <option value="month">Last 30 Days</option>
          <option value="quarter">Last 3 Months</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Students</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.activeStudents}</p>
            </div>
          </div>
          <div className="flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600">+12% vs last period</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Average Score</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.averageScore.toFixed(1)}%</p>
            </div>
          </div>
          <div className="flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600">+3.2% vs last period</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <FileQuestion className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Quiz Attempts</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.totalAttempts}</p>
            </div>
          </div>
          <div className="flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600">+18% vs last period</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.completionRate}%</p>
            </div>
          </div>
          <div className="flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600">+5.1% vs last period</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <PieChart className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Performance Distribution</h3>
          </div>
          <div className="space-y-4">
            {performanceDistribution.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${item.color}`}></div>
                  <span className="text-sm font-medium text-gray-700">{item.range}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${item.color}`}
                      style={{ width: `${(item.count / students.length) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-8 text-right">{item.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quiz Performance */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Quiz Performance</h3>
          </div>
          <div className="space-y-4">
            {quizzes.slice(0, 5).map((quiz, index) => (
              <div key={quiz.id} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 truncate">{quiz.title}</p>
                  <p className="text-xs text-gray-500">{quiz.attempts} attempts</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-blue-500"
                      style={{ width: `${quiz.averageScore}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-12 text-right">
                    {quiz.averageScore.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Student Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Activity</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Total Students</span>
              <span className="font-semibold text-gray-900">{analytics.totalStudents}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Active This Month</span>
              <span className="font-semibold text-green-600">{analytics.activeStudents}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Average Quiz Score</span>
              <span className="font-semibold text-blue-600">{analytics.averageScore.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Completion Rate</span>
              <span className="font-semibold text-purple-600">{analytics.completionRate}%</span>
            </div>
          </div>
        </div>

        {/* Quiz Statistics */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quiz Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Total Quizzes</span>
              <span className="font-semibold text-gray-900">{analytics.totalQuizzes}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Published</span>
              <span className="font-semibold text-green-600">{analytics.publishedQuizzes}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Total Attempts</span>
              <span className="font-semibold text-blue-600">{analytics.totalAttempts}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Average Quiz Score</span>
              <span className="font-semibold text-orange-600">{analytics.averageQuizScore.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Engagement Up</span>
            </div>
            <p className="text-sm text-blue-700">
              Student participation has increased by 18% this month, with more consistent quiz completion rates.
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <BarChart3 className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">Scores Improving</span>
            </div>
            <p className="text-sm text-green-700">
              Average quiz scores have improved by 3.2%, indicating better understanding of the material.
            </p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="w-5 h-5 text-orange-600" />
              <span className="font-medium text-orange-900">Top Performers</span>
            </div>
            <p className="text-sm text-orange-700">
              {performanceDistribution[0].count} students are achieving excellence with 90%+ scores.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;