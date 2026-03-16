import type { Schema, Struct } from '@strapi/strapi';

export interface ComunicazioniAutore extends Struct.ComponentSchema {
  collectionName: 'components_comunicazioni_autores';
  info: {
    displayName: 'autore';
  };
  attributes: {
    nome: Schema.Attribute.String;
    ruolo: Schema.Attribute.Enumeration<
      [
        'Head Coach',
        'Assistant Coach',
        'Team Manager',
        'Presidente',
        'Direttore Sportivo',
        'Segretario',
        'Staff Medico',
      ]
    >;
  };
}

export interface ComunicazioniProgrammaItem extends Struct.ComponentSchema {
  collectionName: 'components_comunicazioni_programma_items';
  info: {
    displayName: 'Programma Item';
  };
  attributes: {
    attivita: Schema.Attribute.String;
    descrizione: Schema.Attribute.Text;
    durata: Schema.Attribute.Time;
    orario: Schema.Attribute.Time;
    relatore: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'comunicazioni.autore': ComunicazioniAutore;
      'comunicazioni.programma-item': ComunicazioniProgrammaItem;
    }
  }
}
