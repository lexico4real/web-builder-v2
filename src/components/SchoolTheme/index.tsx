import { schoolBrandDefaults } from '@/utilities/school/defaults'
import { getSchoolSettings } from '@/utilities/school/getSchoolSettings'

export async function SchoolTheme() {
  const schoolSettings = await getSchoolSettings()

  const primaryColor = schoolSettings.primaryColor || schoolBrandDefaults.primaryColor

  const secondaryColor = schoolSettings.secondaryColor || schoolBrandDefaults.secondaryColor

  const accentColor = schoolSettings.accentColor || schoolBrandDefaults.accentColor

  const cssVariables = `
    :root {
      --school-primary: ${primaryColor};
      --school-secondary: ${secondaryColor};
      --school-accent: ${accentColor};
    }
  `

  return <style>{cssVariables}</style>
}
