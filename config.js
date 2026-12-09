// Forbindelse til Supabase. Lad felterne stå tomme for at køre i demo-tilstand
// (fiktive data, gemmes kun i din egen browser).
// Begge værdier findes i Supabase: Project Settings → API.
// "anon"/"publishable"-nøglen er beregnet til at ligge offentligt – adgangen styres af databasens regler.
window.VAGTPLAN_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: "",
  // Valgfrit: appens offentlige adresse (bruges i invitationstekst). Tom = den aktuelle adresse.
  appUrl: ""
};
