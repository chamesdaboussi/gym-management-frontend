import { HttpErrorResponse } from '@angular/common/http';
export function httpError(err: HttpErrorResponse, action: string): string {
  if (err.status === 0) return 'Connexion impossible : vérifiez Spring Boot et le proxy.';
  if (err.status === 404) return 'Ressource introuvable (404).';
  if (err.status === 400) return 'Données invalides (400). Vérifiez les champs.';
  if (err.status === 409) return 'Conflit : cette opération est impossible.';
  // Le backend DS1 utilise RuntimeException : un 500 peut aussi signaler une ressource absente.
  if (err.status >= 500) return action + ' : erreur serveur. Vérifiez la ressource, les relations ou les règles métier.';
  return action + ' : erreur HTTP ' + err.status;
}