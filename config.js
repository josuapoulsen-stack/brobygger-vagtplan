// Forbindelse til Supabase. Lad felterne stå tomme for at køre i demo-tilstand
// (fiktive data, gemmes kun i din egen browser).
// Begge værdier findes i Supabase: Project Settings → API.
// "anon"/"publishable"-nøglen er beregnet til at ligge offentligt – adgangen styres af databasens regler.
window.VAGTPLAN_CONFIG = {
  supabaseUrl: "https://uprtdjehnwuhhrtjisuv.supabase.co",
  supabaseAnonKey: "sb_publishable_CIKp0T950vkbKbS7MkO3RQ_B_1SjQ17",
  // Valgfrit: appens offentlige adresse (bruges i invitationstekst). Tom = den aktuelle adresse.
  appUrl: "https://josuapoulsen-stack.github.io/brobygger-vagtplan/"
};
