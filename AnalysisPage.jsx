import { motion } from 'framer-motion'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, Tooltip as RTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area, CartesianGrid
} from 'recharts'
import styles from './AnalysisPage.module.css'
import CountUp from 'react-countup'

const radarData = [
  { factor: 'Age', weight: 88 },
  { factor: 'Glucose', weight: 76 },
  { factor: 'Hypertension', weight: 82 },
  { factor: 'BMI', weight: 65 },
  { factor: 'Heart Disease', weight: 79 },
  { factor: 'Smoking', weight: 58 },
]

const barData = [
  { age: '< 30', risk: 4 },
  { age: '30-40', risk: 14 },
  { age: '40-50', risk: 28 },
  { age: '50-60', risk: 47 },
  { age: '60-70', risk: 68 },
  { age: '70+', risk: 85 },
]

const areaData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
]

const pieData = [
  { name: 'Never Smoked', value: 41 },
  { name: 'Formerly Smoked', value: 30 },
  { name: 'Currently Smokes', value: 22 },
  { name: 'Unknown', value: 7 },
]

const PIE_COLORS = ['#00d2ff', '#3a7bd5', '#ff3d71', '#ffaa00']

const METRICS = [
  { label: 'Detection Accuracy', value: 94.2, suffix: '%', color: '#00d2ff' },
  { label: 'Model Sensitivity', value: 91.5, suffix: '%', color: '#00e096' },
  { label: 'Data Precision', value: 93.1, suffix: '%', color: '#3a7bd5' },
  { label: 'F1 Reliability', value: 92.3, suffix: '%', color: '#ffaa00' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  })
}

export default function AnalysisPage() {
  console.log('AnalysisPage mounting...');
  return (
    <div className={styles.page} style={{ minHeight: '100vh' }}>
      {/* Hero */}
      <motion.div className={styles.hero} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
        <div className={styles.eyebrow}>
          <span className={styles.dot} /> Clinical Data Insights
        </div>
        <h1>Model <span className={styles.gradient}>Evaluation</span> & Analytics</h1>
        <p>A high-fidelity analysis of the clinical parameters and predictive performance of the Brain Stroke Detection system.</p>
      </motion.div>

      {/* Metrics */}
      <div className={styles.metricsGrid}>
        {METRICS.map((m, i) => (
          <motion.div key={m.label} className={styles.metricCard} custom={i} variants={cardVariants} initial="hidden" animate="show">
            <div className={styles.metricValue} style={{ color: m.color }}>
              <CountUp end={m.value} duration={2} delay={0.3 + i * 0.1} decimals={1} suffix={m.suffix} />
            </div>
            <div className={styles.metricLabel}>{m.label}</div>
            <div className={styles.metricBar}>
              <motion.div
                className={styles.metricBarFill}
                style={{ background: m.color }}
                initial={{ width: 0 }}
                animate={{ width: `${m.value}%` }}
                transition={{ delay: 0.5 + i * 0.1, duration: 1, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className={styles.chartsGrid}>
        {/* Radar */}
        <motion.div className={styles.chartCard} custom={4} variants={cardVariants} initial="hidden" animate="show">
          <div className={styles.chartHeader}>
            <h3>Feature Importance</h3>
            <p>Weight of clinical markers in detection</p>
          </div>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%" aspect={1.5}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="factor" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Weight"
                  dataKey="weight"
                  stroke="#00d2ff"
                  fill="#00d2ff"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <RTooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Bar */}
        <motion.div className={styles.chartCard} custom={5} variants={cardVariants} initial="hidden" animate="show">
          <div className={styles.chartHeader}>
            <h3>Risk Distribution</h3>
            <p>Stroke incidents (%) by age bracket</p>
          </div>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%" aspect={1.5}>
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="age" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <RTooltip cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                <Bar dataKey="risk" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d2ff" />
                    <stop offset="100%" stopColor="#3a7bd5" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pie */}
        <motion.div className={styles.chartCard} custom={6} variants={cardVariants} initial="hidden" animate="show">
          <div className={styles.chartHeader}>
            <h3>Lifestyle Factors</h3>
            <p>Smoking status impact on diagnosis</p>
          </div>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%" aspect={1.5}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} stroke="rgba(255,255,255,0.1)" />
                  ))}
                </Pie>
                <RTooltip />
                <Legend iconType="circle" verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Area */}
        <motion.div className={styles.chartCard} custom={7} variants={cardVariants} initial="hidden" animate="show">
          <div className={styles.chartHeader}>
            <h3>Diagnostic Throughput</h3>
            <p>Processed evaluations per period</p>
          </div>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height="100%" aspect={1.5}>
              <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00d2ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <RTooltip />
                <Area type="monotone" dataKey="value" stroke="#00d2ff" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
