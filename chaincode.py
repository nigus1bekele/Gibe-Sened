"""
Gibe-Sened: Parametric Climate Insurance Chaincode
Hyperledger Fabric Private Channel Chaincode
Language: Python (Fabric Contract API Style)
Date: February 2026
"""

import json
import hashlib

class GibeSenedParametricContract:
    def __init__(self):
        self.state = {}

    def init_ledger(self):
        """Initializes ledger with baseline configurations if needed."""
        return "Gibe-Sened Parametric Ledger Initialized."

    def register_policy(self, policy_id: str, farmer_fayda_id: str, crop_type: str, 
                        gps_coordinates: str, insured_hectares: float, premium_etb: float, 
                        payout_amount_etb: float, voice_recording_hash: str, 
                        telebirr_wallet: str) -> dict:
        """
        Registers a smart contract policy triggered by a voice signature.
        Binds farmer identity (Fayda) and voice print hash to parametric criteria.
        """
        policy = {
            "policy_id": policy_id,
            "farmer_fayda_id": farmer_fayda_id,
            "crop_type": crop_type,
            "gps_coordinates": gps_coordinates,
            "insured_hectares": float(insured_hectares),
            "premium_etb": float(premium_etb),
            "payout_amount_etb": float(payout_amount_etb),
            "voice_recording_hash": voice_recording_hash,
            "telebirr_wallet": telebirr_wallet,
            "status": "ACTIVE", # ACTIVE, TRIGGERED, PAID, EXPIRED
            "ndwi_readings": [],
            "payout_tx_id": None
        }
        self.state[policy_id] = policy
        return policy

    def record_satellite_telemetry(self, policy_id: str, timestamp: str, 
                                  ndvi: float, ndwi: float, oracle_signature: str) -> dict:
        """
        Called by Gibe-Agent Oracle. Records satellite moisture inputs.
        Verifies signatures and evaluates parametric drought triggers.
        """
        if policy_id not in self.state:
            raise ValueError(f"Policy {policy_id} does not exist.")
        
        policy = self.state[policy_id]
        if policy["status"] != "ACTIVE":
            return {"status": policy["status"], "message": "Policy is not active."}

        # Verify oracle signature mock
        if not oracle_signature or len(oracle_signature) < 10:
            raise PermissionError("Invalid Oracle Signature. Rejecting telemetry.")

        # Record reading
        reading = {
            "timestamp": timestamp,
            "ndvi": float(ndvi),
            "ndwi": float(ndwi)
        }
        policy["ndwi_readings"].append(reading)

        # Check if drought threshold reached:
        # Parametric Rule: NDWI drops below -0.2 for consecutive readings (e.g. 14 days/3 cycles)
        consecutive_drought_readings = 0
        threshold_violation = False
        
        # In this mock, we scan the last 3 readings to see if water content is below drought line
        for r in reversed(policy["ndwi_readings"]):
            if r["ndwi"] < -0.2:
                consecutive_drought_readings += 1
            else:
                break # Reset count on healthy reading
            
            if consecutive_drought_readings >= 3:
                threshold_violation = True
                break

        if threshold_violation:
            # Transition policy state to TRIGGERED
            policy["status"] = "TRIGGERED"
            
            # Execute Settlement Call Trigger
            payout_res = self._execute_telebirr_payout(policy)
            policy["status"] = "PAID"
            policy["payout_tx_id"] = payout_res["transaction_id"]

        self.state[policy_id] = policy
        return policy

    def _execute_telebirr_payout(self, policy: dict) -> dict:
        """
        Internal integration call simulating the Telebirr H5 SDK payout.
        """
        # Hashing transaction details for blockchain integrity
        payload = f"{policy['policy_id']}:{policy['telebirr_wallet']}:{policy['payout_amount_etb']}"
        tx_hash = hashlib.sha256(payload.encode()).hexdigest()
        
        return {
            "success": True,
            "transaction_id": f"TX-TBR-{tx_hash[:12].upper()}",
            "amount_paid": policy["payout_amount_etb"],
            "wallet": policy["telebirr_wallet"]
        }

    def query_policy(self, policy_id: str) -> dict:
        """Queries the current ledger state for a policy."""
        if policy_id not in self.state:
            raise ValueError(f"Policy {policy_id} does not exist.")
        return self.state[policy_id]
