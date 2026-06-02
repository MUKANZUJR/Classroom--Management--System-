import { useState, useEffect } from 'react'
import { FiDownload } from 'react-icons/fi'
import DashboardLayoutNew from '../../layouts/DashboardLayoutNew'
import { Card, CardBody } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Select } from '../../components/ui/Select'
import { Table } from '../../components/ui/Table'
import { Badge } from '../../components/ui/Badge'
import { formatGPA } from '../../utils/formatters'
import apiClient from '../../services/apiClient'

const Grades = () => {
  const [selectedCourse, setSelectedCourse] = useState('')
  const [grades, setGrades] = useState([])
  const [classrooms, setClassrooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchGradesData()
  }, [])

  useEffect(() => {
    if (selectedCourse) {
      fetchGradesByClassroom()
    }
  }, [selectedCourse])

  const fetchGradesData = async () => {
    try {
      const [gradRes, classRes] = await Promise.all([
        apiClient.get('/grades'),
        apiClient.get('/classrooms'),
      ])
      setGrades(gradRes.data || [])
      setClassrooms(classRes.data || [])
      if (classRes.data?.length > 0) {
        setSelectedCourse(classRes.data[0].id)
      }
    } catch (err) {
      setError('Failed to load grades data')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchGradesByClassroom = async () => {
    try {
      const res = await apiClient.get(`/grades?classroomId=${selectedCourse}`)
      setGrades(res.data || [])
    } catch (err) {
      setError('Failed to load classroom grades')
      console.error(err)
    }
  }

  const getGradeColor = (status) => {
    const statusMap = {
      excellent: 'success',
      good: 'primary',
      satisfactory: 'warning',
      poor: 'danger',
    }
    return statusMap[status] || 'primary'
  }

  const getGradeStatus = (percentage) => {
    if (percentage >= 90) return 'excellent'
    if (percentage >= 80) return 'good'
    if (percentage >= 70) return 'satisfactory'
    return 'poor'
  }

  const formatGradeData = () => {
    return grades.map((g) => ({
      ...g,
      student: g.student_name || g.student || '',
      percentage: Math.round((g.score / g.max_score) * 100) || 0,
      status: getGradeStatus(Math.round((g.score / g.max_score) * 100) || 0),
      grade: g.score || 0,
    }))
  }

  const courseGrades = formatGradeData().filter((g) => g.classroom_id === parseInt(selectedCourse))
  const avgGrade = courseGrades.length > 0 ? (courseGrades.reduce((sum, g) => sum + g.percentage, 0) / courseGrades.length).toFixed(2) : 0
  const classGPA = courseGrades.length > 0 ? formatGPA(
    courseGrades.reduce((sum, g) => sum + (g.percentage >= 90 ? 4.0 : g.percentage >= 80 ? 3.5 : g.percentage >= 70 ? 3.0 : 2.0), 0) /
      courseGrades.length
  ) : 0

  return (
    <DashboardLayoutNew pageTitle="Grades" pageDescription="View and manage student grades">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Grade Summary</h2>
          </div>
          <Button variant="primary" className="flex items-center gap-2">
            <FiDownload />
            Export Grades
          </Button>
        </div>

        {/* Course Filter */}
        <div className="mb-6 flex gap-4 items-end">
          <div className="flex-1 max-w-xs">
            <Select
              label="Select Course"
              options={classrooms.map((c) => ({ label: c.name, value: c.id }))}
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
            />
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Class Average', value: avgGrade, suffix: '%' },
            { label: 'Class GPA', value: classGPA, suffix: '' },
            { label: 'Total Students', value: courseGrades.length, suffix: '' },
          ].map((stat, index) => (
            <Card key={index}>
              <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {loading ? '...' : stat.value}
                <span className="text-lg text-gray-500">{stat.suffix}</span>
              </p>
            </Card>
          ))}
        </div>

        {/* Grade Distribution */}
        <Card className="mb-8">
          <div className="pb-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Grade Distribution</h3>
          </div>
          <CardBody>
            <div className="space-y-4">
              {[
                { label: 'Excellent (A: 90-100)', count: courseGrades.filter((g) => g.percentage >= 90).length, color: 'bg-green-500' },
                { label: 'Good (B: 80-89)', count: courseGrades.filter((g) => g.percentage >= 80 && g.percentage < 90).length, color: 'bg-blue-500' },
                { label: 'Satisfactory (C: 70-79)', count: courseGrades.filter((g) => g.percentage >= 70 && g.percentage < 80).length, color: 'bg-yellow-500' },
              ].map((dist, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm font-medium text-gray-900 dark:text-white mb-2">
                    <span>{dist.label}</span>
                    <span>{dist.count} students</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={dist.color}
                      style={{ width: `${courseGrades.length > 0 ? (dist.count / courseGrades.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Grades Table */}
        <Card>
          <CardBody>
            <Table 
              columns={[
                { key: 'student', label: 'Student Name' },
                { key: 'grade', label: 'Grade' },
                {
                  key: 'percentage',
                  label: 'Percentage',
                  render: (value) => `${value}%`,
                },
                {
                  key: 'status',
                  label: 'Status',
                  render: (value) => (
                    <Badge variant={getGradeColor(value)}>
                      {value.charAt(0).toUpperCase() + value.slice(1)}
                    </Badge>
                  ),
                },
              ]}
              data={loading ? [] : courseGrades}
            />
          </CardBody>
        </Card>
      </div>
    </DashboardLayoutNew>
  )
}

export default Grades
