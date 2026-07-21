'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { fadeUpVariants, containerVariants } from '@/lib/animations'
import { CheckCircle, AlertCircle, Loader } from 'lucide-react'

export function AffiliateForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    city: '',
    state: '',
    country: '',
    occupation: '',
    company: '',
    experience: '',
    interests: [] as string[],
    bankName: '',
    accountName: '',
    accountNumber: '',
    heardAbout: '',
    socialMedia: '',
    website: '',
    agreeTerms: false,
    agreePrivacy: false,
    agreeContact: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const interestOptions = [
    'Real Estate Sales',
    'Property Development',
    'Land Sales',
    'Construction',
    'Investment Advisory',
    'Business Consultancy',
    'General Contracts',
  ]

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as any
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      if (name === 'interests') {
        setFormData((prev) => ({
          ...prev,
          interests: checked
            ? [...prev.interests, value]
            : prev.interests.filter((i) => i !== value),
        }))
      } else {
        setFormData((prev) => ({ ...prev, [name]: checked }))
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.email.trim()) newErrors.email = 'Email address is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email address'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.state.trim()) newErrors.state = 'State is required'
    if (!formData.country.trim()) newErrors.country = 'Country is required'
    if (!formData.occupation.trim()) newErrors.occupation = 'Occupation is required'
    if (!formData.experience) newErrors.experience = 'Years of experience is required'
    if (formData.interests.length === 0) newErrors.interests = 'Select at least one area of interest'
    if (!formData.bankName.trim()) newErrors.bankName = 'Bank name is required'
    if (!formData.accountName.trim()) newErrors.accountName = 'Account name is required'
    if (!formData.accountNumber.trim()) newErrors.accountNumber = 'Account number is required'
    if (!formData.heardAbout.trim()) newErrors.heardAbout = 'Please tell us how you heard about us'
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the Terms and Conditions'
    if (!formData.agreePrivacy) newErrors.agreePrivacy = 'You must agree to the Privacy Policy'
    if (!formData.agreeContact) newErrors.agreeContact = 'You must consent to being contacted'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    setApiError('')

    try {
      const res = await fetch('/api/send-affiliate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        setApiError(data.error || 'Something went wrong. Please try again.')
        return
      }

      setSubmitted(true)
      setFormData({
        fullName: '',
        dateOfBirth: '',
        gender: '',
        phone: '',
        whatsapp: '',
        email: '',
        address: '',
        city: '',
        state: '',
        country: '',
        occupation: '',
        company: '',
        experience: '',
        interests: [],
        bankName: '',
        accountName: '',
        accountNumber: '',
        heardAbout: '',
        socialMedia: '',
        website: '',
        agreeTerms: false,
        agreePrivacy: false,
        agreeContact: false,
      })

      setTimeout(() => setSubmitted(false), 8000)
    } catch {
      setApiError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-green-50 border-2 border-green-200 rounded-xl p-8 text-center"
      >
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-900 mb-2">Application Submitted Successfully!</h3>
        <p className="text-green-700 mb-4">
          Thank you for applying to join our Affiliate Program. Our team will review your application and contact you within 2-3 business days.
        </p>
        <p className="text-sm text-green-600">We&apos;re excited to have you on board!</p>
      </motion.div>
    )
  }

  return (
    <motion.form
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="bg-card rounded-2xl p-8 md:p-10 border border-border shadow-lg space-y-10"
    >
      {apiError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2"
        >
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          {apiError}
        </motion.div>
      )}
      {/* Personal Information */}
      <motion.div variants={fadeUpVariants} className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-bold">1</span>
          </div>
          <h3 className="text-2xl font-bold text-card-foreground">Personal Information</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.fullName ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter your full name"
            />
            {errors.fullName && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Date of Birth</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background"
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.phone ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter your phone number"
            />
            {errors.phone && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">WhatsApp Number</label>
            <input
              type="tel"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background"
              placeholder="Enter your WhatsApp number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.email ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter your email address"
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Residential Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-border bg-background"
            placeholder="Enter your residential address"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.city ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter your city"
            />
            {errors.city && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              State <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.state ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter your state"
            />
            {errors.state && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.state}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Country <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.country ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter your country"
            />
            {errors.country && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.country}
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Professional Information */}
      <motion.div variants={fadeUpVariants} className="space-y-6 pt-10 border-t border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-bold">2</span>
          </div>
          <h3 className="text-2xl font-bold text-card-foreground">Professional Information</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Occupation <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.occupation ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter your occupation"
            />
            {errors.occupation && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.occupation}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Company Name</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background"
              placeholder="Enter your company name (optional)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Years of Experience <span className="text-red-500">*</span>
            </label>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.experience ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
            >
              <option value="">Select experience level</option>
              <option value="0-2">0-2 years</option>
              <option value="2-5">2-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="10+">10+ years</option>
            </select>
            {errors.experience && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.experience}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Areas of Interest <span className="text-red-500">*</span>
          </label>
          <div className="space-y-3">
            {interestOptions.map((option) => (
              <label key={option} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="interests"
                  value={option}
                  checked={formData.interests.includes(option)}
                  onChange={handleChange}
                  className="w-4 h-4 text-primary rounded border-border"
                />
                <span className="text-foreground">{option}</span>
              </label>
            ))}
          </div>
          {errors.interests && (
            <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.interests}
            </p>
          )}
        </div>
      </motion.div>

      {/* Banking Details */}
      <motion.div variants={fadeUpVariants} className="space-y-6 pt-10 border-t border-border">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-bold">3</span>
          </div>
          <h3 className="text-2xl font-bold text-card-foreground">Banking Details</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-6 ml-13">
          Your banking details are used only for approved commission payments and are kept secure.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Bank Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="bankName"
              value={formData.bankName}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.bankName ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter your bank name"
            />
            {errors.bankName && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.bankName}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Account Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="accountName"
              value={formData.accountName}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.accountName ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter account holder name"
            />
            {errors.accountName && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.accountName}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-2">
              Account Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="accountNumber"
              value={formData.accountNumber}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                errors.accountNumber ? 'border-red-500 bg-red-50' : 'border-border bg-background'
              }`}
              placeholder="Enter your account number"
            />
            {errors.accountNumber && (
              <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.accountNumber}
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Referral & Marketing */}
      <motion.div variants={fadeUpVariants} className="space-y-6 pt-10 border-t border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-bold">4</span>
          </div>
          <h3 className="text-2xl font-bold text-card-foreground">Referral & Marketing</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            How did you hear about us? <span className="text-red-500">*</span>
          </label>
          <select
            name="heardAbout"
            value={formData.heardAbout}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              errors.heardAbout ? 'border-red-500 bg-red-50' : 'border-border bg-background'
            }`}
          >
            <option value="">Select an option</option>
            <option value="social-media">Social Media</option>
            <option value="website">Website</option>
            <option value="referral">Referral</option>
            <option value="news">News/Media</option>
            <option value="other">Other</option>
          </select>
          {errors.heardAbout && (
            <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.heardAbout}
            </p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Social Media Handles</label>
            <input
              type="text"
              name="socialMedia"
              value={formData.socialMedia}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background"
              placeholder="e.g., @yourhandle (optional)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Website</label>
            <input
              type="url"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background"
              placeholder="https://yourwebsite.com (optional)"
            />
          </div>
        </div>
      </motion.div>

      {/* Agreement */}
      <motion.div variants={fadeUpVariants} className="space-y-4 pt-10 border-t border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-bold">5</span>
          </div>
          <h3 className="text-2xl font-bold text-card-foreground">Agreement</h3>
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="agreeTerms"
            checked={formData.agreeTerms}
            onChange={handleChange}
            className="w-4 h-4 text-primary rounded border-border mt-1 flex-shrink-0"
          />
          <span className="text-foreground">
            I agree to the <a href="/terms" className="text-primary hover:underline">Terms and Conditions</a>
            <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.agreeTerms && (
          <p className="text-red-600 text-sm flex items-center gap-1 ml-7">
            <AlertCircle className="w-4 h-4" />
            {errors.agreeTerms}
          </p>
        )}

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="agreePrivacy"
            checked={formData.agreePrivacy}
            onChange={handleChange}
            className="w-4 h-4 text-primary rounded border-border mt-1 flex-shrink-0"
          />
          <span className="text-foreground">
            I agree to the <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>
            <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.agreePrivacy && (
          <p className="text-red-600 text-sm flex items-center gap-1 ml-7">
            <AlertCircle className="w-4 h-4" />
            {errors.agreePrivacy}
          </p>
        )}

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="agreeContact"
            checked={formData.agreeContact}
            onChange={handleChange}
            className="w-4 h-4 text-primary rounded border-border mt-1 flex-shrink-0"
          />
          <span className="text-foreground">
            I consent to being contacted regarding the Affiliate Program <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.agreeContact && (
          <p className="text-red-600 text-sm flex items-center gap-1 ml-7">
            <AlertCircle className="w-4 h-4" />
            {errors.agreeContact}
          </p>
        )}
      </motion.div>

      {/* Submit Button */}
      <motion.button
        variants={fadeUpVariants}
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading && <Loader className="w-5 h-5 animate-spin" />}
        {loading ? 'Submitting...' : 'Apply Now'}
      </motion.button>
    </motion.form>
  )
}
