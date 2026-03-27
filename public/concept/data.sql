CREATE TABLE Chauffeur(
   id_chauffeur INT,
   nom VARCHAR(50),
   prenom VARCHAR(50),
   nu_permis INT,
   telephone VARCHAR(50),
   PRIMARY KEY(id_chauffeur)
)ENGINE=InnoDB;

CREATE TABLE Bus(
   id_bus INT,
   immatriculation VARCHAR(50),
   modele VARCHAR(50),
   capacite INT,
   PRIMARY KEY(id_bus)
)ENGINE=InnoDB

CREATE TABLE Passagers(
   id_passager INT,
   nom VARCHAR(50),
   prenom VARCHAR(50),
   email VARCHAR(50),
   PRIMARY KEY(id_passager)
)ENGINE=InnoDB;

CREATE TABLE Billet(
   id_billet INT,
   date_voyage DATETIME,
   num_siege INT,
   prix INT,
   id_passager INT NOT NULL,
   id_bus INT NOT NULL,
   PRIMARY KEY(id_billet),
   FOREIGN KEY(id_passager) REFERENCES Passagers(id_passager),
   FOREIGN KEY(id_bus) REFERENCES Bus(id_bus)
)ENGINE=InnoDB;

CREATE TABLE Conduire(
   id_chauffeur INT,
   id_bus INT,
   PRIMARY KEY(id_chauffeur, id_bus),
   FOREIGN KEY(id_chauffeur) REFERENCES Chauffeur(id_chauffeur),
   FOREIGN KEY(id_bus) REFERENCES Bus(id_bus)
)ENGINE=InnoDB;
