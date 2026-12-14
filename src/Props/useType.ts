
export type ArtworkType = "ORIGINAL" | "REPRODUCTION";

export type ArtisticType = "PAINTING" | "DRAWING" | "SCULPTURE" | "PHOTOGRAPHY" | "DIGITAL_ART" | "TEXTILE_ART" | 
    "CERAMICS" | "PRINTMAKING" | "MIXED_MEDIA" | "INSTALLATION_AND_CONTEMPORARY_ART" | "OTHERS";

export type ArtisticSpeciality = "PAINTING" | "DRAWING" | "SCULPTURE" | "PHOTOGRAPHY" | "DIGITAL_ART" | "TEXTILE_ART" |
    "CERAMICS" | "PRINTMAKING" | "MIXED_MEDIA" | "INSTALLATION_AND_CONTEMPORARY_ART" | "OTHERS";

export type ArtisticStyle = "ABSTRACT" | "REALISM" | "CONTEMPORARY" | "EXPRESSIONISM"| "IMPRESSIONISM" | "SURREALISM" | "CUBISM" | "MINIMALISM" |
    "FIGURATIVE" | "POP_ART" | "TRADITIONAL_AFRICAN_ART" | "AFRO_FUTURISM" | "GEOMETRIC_ART" | "SYMBOLISM" | "STREET_ART" | "OTHERS";

export type GalleryType = "COMMERCIAL_ART_GALLERY" | "CONTEMPORARY_ART_GALLERY" | "MODERN_ART_GALLERY" | "TRADITIONAL_ART_GALLERY" | 
    "FINE_ART_GALLERY" | "DIGITAL_ART_GALLERY" | "PHOTOGRAPHY_GALLERY" | "SCULPTURE_GALLERY" | "PUBLIC_ART_GALLERY" | "PRIVATE_ART_GALLERY" | 
    "NON_PROFIT_ART_GALLERY"  | "ARTIST_RUN_GALLERY" | "COOPERATIVE_ART_GALLERY" | "ONLINE_ART_GALLERY" | "UNIVERSITY_ART_GALLERY";

export type City = "YAOUNDE" | "DOUALA" | "BAFOUSSAM" | "GAROUA" | "MAROUA" | "BAMENDA" | "NGAOUNDERE" | "DSCHANG" | "KUMBA" | "KOUSSERI" | 
    "BERTOUA" | "LIMBE" | "BUEA" | "MOKOLO" | "GUIDER" | "FOUMBAN" | "FOUMBOT" | "NKONGSAMBA" | "EBOLOWA" | "KRIBI" | "KUMBO"| "YAGOUA"| 
    "KAELE"| "MEIGANGA" | "MORA" | "EDEA" | "SANGMELIMA" | "TIKO" | "MBALMAYO" | "BAFIA" | "BANYO" | "BATOURI" | "MAMFE" | "TOUBORO" | 
    "NGONG" | "NGAOUNDAL" | "WUM" | "POUSS" | "MBOUDA" | "FIGUIL" | "NDOP" | "YOKADOUMA" | "LOUM" | "TIBATI"| "ABONG_MBANG" | "AKONOLINGA" | 
    "AMBAM" | "BAFANG" | "MBANGA" | "OBALA" | "OTHERS";

export interface Media {
    "id": number,
    "fileName": string,
    "fileUrl": string,
    "fileType": string
}

export interface Article {
    id?: number | string,
    "publicId": string,
    "type": ArtisticType,
    "title": string
    "content": string,
    "artist": string,
    "artworkType"?: ArtworkType,
    "image"?: Media,
    "price": number,
    "isAvailable": boolean,
    "createdAt": string,
    "updatedAt": string
}

export interface Artist {
    id?: number | string,
    "publicId": string,
    "name": string,
    "bibliography": string,
    "speciality": ArtisticSpeciality,
    "artisticStyle": ArtisticType,
    "image": Media,
    "portfolioUrl": string,
    "socialLinks": string,
    "verificationStatus": boolean
}

export interface Gallery {
    id?: string | number,
    "publicId": string,
    "name": string,
    "city": City,
    "Location": string,
    "galleryType": GalleryType,
    "image": Media,
    "website": string,
    "businessRegistrationNumber": string
}

export interface Exhibition {
    id?: number | string,
    "publicId": string,
    "title": string,
    "description": string,
    "image": Media,
    "organizer": string,
    "participatingArtists": [
      {
        "name": string,
        "bibliography": string,
        "speciality": ArtisticSpeciality,
        "artisticStyle": ArtisticStyle,
        "image": Media,
        "portfolioUrl": string,
        "socialLinks": string,
        "verificationStatus": boolean
      }
    ],
    "startDate": string,
    "endDate": string,
    "city": City,
    "location": string
}
