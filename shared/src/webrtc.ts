export type OfferPayload = {
  to: string;
  offer: RTCSessionDescriptionInit;
};

export type AnswerPayload = {
  to: string;
  answer: RTCSessionDescriptionInit;
};

export type IceCandidatePayload = {
  to: string;
  candidate: RTCIceCandidateInit;
};

export type OfferToClient = {
  from: string;
  offer: RTCSessionDescriptionInit;
};

export type AnswerToClient = {
  from: string;
  answer: RTCSessionDescriptionInit;
};

export type IceCandidateToClient = {
  from: string;
  candidate: RTCIceCandidateInit;
};
