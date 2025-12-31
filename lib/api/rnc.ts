// Mock RNC (Registo Notariado Central) API integration
// In production, this would connect to the actual government API

export interface RNCData {
  fullName: string
  nif: string
  dateOfBirth: string
  placeOfBirth: string
  nationality: string
  gender: string
  maritalStatus: string
  address: {
    street: string
    city: string
    province: string
    postalCode: string
  }
  phoneNumber: string
  email?: string
  profession?: string
  documentType: "CNI" | "PASSPORT"
  documentNumber: string
  documentIssueDate: string
  documentExpiryDate: string
  fatherName: string
  motherName: string
}

export async function fetchRNCData(documentNumber: string): Promise<RNCData> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Mock data - in production, this would be real API response
  const mockData: RNCData = {
    fullName: "João Silva Santos",
    nif: "123456789BA",
    dateOfBirth: "1985-03-15",
    placeOfBirth: "Praia", // Changed from Luanda to Praia (Cape Verde capital)
    nationality: "Cabo-verdiana", // Changed from Angolana to Cabo-verdiana
    gender: "Masculino",
    maritalStatus: "Solteiro",
    address: {
      street: "Rua da Missão, Nº 123",
      city: "Praia", // Changed from Luanda to Praia
      province: "Praia", // Changed from Luanda to Praia
      postalCode: "7600",
    },
    phoneNumber: "+238 991 23 45", // Updated to Cape Verde phone number
    email: "joao.silva@example.com",
    profession: "Engenheiro",
    documentType: "CNI",
    documentNumber: documentNumber,
    documentIssueDate: "2020-01-15",
    documentExpiryDate: "2030-01-15",
    fatherName: "Manuel Santos",
    motherName: "Maria Silva",
  }

  return mockData
}

export async function verifyRNCConsent(nif: string, consent: boolean): Promise<boolean> {
  // Simulate consent verification
  await new Promise((resolve) => setTimeout(resolve, 500))
  return consent
}
