
import streamlit as st
import pandas as pd
import plotly.express as px
from pathlib import Path

# -------------------------------------------------
# Page config
# -------------------------------------------------
st.set_page_config(
    page_title="ATE AI Failure Intelligence Dashboard",
    layout="wide",
    initial_sidebar_state="expanded"
)

DATA_DIR = Path("dashboard_data")

# -------------------------------------------------
# Helpers
# -------------------------------------------------
@st.cache_data
def load_csv(name):
    path = DATA_DIR / name
    if not path.exists():
        return pd.DataFrame()
    return pd.read_csv(path)

def show_df(df, title=None, height=350):
    if title:
        st.subheader(title)
    if df.empty:
        st.warning("No data available.")
    else:
        st.dataframe(df, use_container_width=True, height=height)

def metric_card(label, value):
    st.metric(label, value)

# -------------------------------------------------
# Load data
# -------------------------------------------------
input_file_summary = load_csv("input_file_summary.csv")
parser_capability = load_csv("parser_capability_summary.csv")
ai_model_summary = load_csv("ai_model_summary.csv")

spf_chains = load_csv("spf_chains.csv")
spf_flops = load_csv("spf_flops.csv")
spf_localized_failures = load_csv("spf_localized_failures.csv")

stil_vectors = load_csv("stil_vectors.csv")
stil_scan_channels = load_csv("stil_scan_channels.csv")
stil_localized_failures = load_csv("stil_localized_failures.csv")
stil_ai_pattern_summary = load_csv("stil_ai_pattern_summary.csv")

wgl_vectors = load_csv("wgl_vectors.csv")
wgl_ai_pattern_summary = load_csv("wgl_ai_pattern_summary.csv")

ai_enriched_failures = load_csv("ai_enriched_failures.csv")
ai_recommendation_same = load_csv("ai_recommendation_same_design.csv")
ai_recommendation_cross = load_csv("ai_recommendation_cross_design.csv")
final_recommendation = load_csv("final_recommendation_summary.csv")

# -------------------------------------------------
# Sidebar
# -------------------------------------------------
st.sidebar.title("ATE AI Dashboard")

page = st.sidebar.radio(
    "Select View",
    [
        "Executive Summary",
        "SPF Structure",
        "STIL Analysis",
        "WGL Analysis",
        "Failure Localization",
        "AI Anomaly Intelligence",
        "Privacy & Learning",
        "Optimized Test Recommendation",
        "Raw Data Explorer"
    ]
)

st.sidebar.markdown("---")
st.sidebar.caption("Milestone-1: Parser + Localization + AI Scoring + Recommendation")

# -------------------------------------------------
# Executive Summary
# -------------------------------------------------
if page == "Executive Summary":
    st.title("ATE AI Failure Intelligence Dashboard")
    st.markdown(
        """
        This dashboard demonstrates a Milestone-1 flow for parsing test data, localizing failures,
        applying AI anomaly scoring, enforcing customer privacy boundaries, and generating optimized
        test-pattern recommendations.
        """
    )

    c1, c2, c3, c4 = st.columns(4)

    with c1:
        metric_card("STIL Vectors", len(stil_vectors))
    with c2:
        metric_card("WGL Vectors", len(wgl_vectors))
    with c3:
        metric_card("SPF Flops", len(spf_flops))
    with c4:
        metric_card("AI Recommendations", len(final_recommendation))

    st.markdown("---")

    show_df(input_file_summary, "Input File Processing Summary")
    show_df(parser_capability, "Parser & Intelligence Capability Summary")
    show_df(ai_model_summary, "AI Model Summary")

    st.info(
        "Note: Exact flop localization for the production STIL requires the matching production SPF. "
        "The uploaded SPF is a smaller 3-chain example used to demonstrate exact scanout-bit to flop mapping."
    )

# -------------------------------------------------
# SPF Structure
# -------------------------------------------------
elif page == "SPF Structure":
    st.title("SPF Scan Chain & Flop Structure")

    c1, c2, c3 = st.columns(3)
    with c1:
        metric_card("Scan Chains", len(spf_chains))
    with c2:
        metric_card("Total Flops", len(spf_flops))
    with c3:
        avg_flops = round(len(spf_flops) / max(len(spf_chains), 1), 2)
        metric_card("Avg Flops / Chain", avg_flops)

    show_df(spf_chains, "SPF Scan Chains")
    show_df(spf_flops, "SPF Flop Mapping")

    if not spf_flops.empty:
        fig = px.histogram(
            spf_flops,
            x="chain_name",
            title="Flop Count per Scan Chain",
            labels={"chain_name": "Scan Chain"}
        )
        st.plotly_chart(fig, use_container_width=True)

# -------------------------------------------------
# STIL Analysis
# -------------------------------------------------
elif page == "STIL Analysis":
    st.title("STIL Pattern / Vector / Scan Channel Analysis")

    c1, c2, c3, c4 = st.columns(4)
    with c1:
        metric_card("STIL Vector Rows", len(stil_vectors))
    with c2:
        metric_card("Scan Channels", len(stil_scan_channels))
    with c3:
        metric_card("Pattern Labels", stil_vectors["pattern_label"].nunique() if "pattern_label" in stil_vectors else 0)
    with c4:
        metric_card("Vector Types", stil_vectors["vector_type"].nunique() if "vector_type" in stil_vectors else 0)

    if not stil_vectors.empty and "vector_type" in stil_vectors:
        vector_type_counts = stil_vectors["vector_type"].value_counts().reset_index()
        vector_type_counts.columns = ["vector_type", "count"]

        fig = px.bar(
            vector_type_counts,
            x="vector_type",
            y="count",
            title="STIL Vector Type Distribution"
        )
        st.plotly_chart(fig, use_container_width=True)

    if not stil_vectors.empty and "pattern_label" in stil_vectors:
        pattern_counts = stil_vectors["pattern_label"].astype(str).value_counts().reset_index()
        pattern_counts.columns = ["pattern_label", "count"]

        fig = px.bar(
            pattern_counts,
            x="pattern_label",
            y="count",
            title="STIL Pattern Vector Count"
        )
        st.plotly_chart(fig, use_container_width=True)

    show_df(stil_scan_channels, "STIL Scan Channel Map")
    show_df(stil_vectors.head(1000), "STIL Vector Records Sample", height=450)

# -------------------------------------------------
# WGL Analysis
# -------------------------------------------------
elif page == "WGL Analysis":
    st.title("WGL Tester Vector / MBIST-IJTAG Analysis")

    c1, c2, c3 = st.columns(3)
    with c1:
        metric_card("WGL Vector Rows", len(wgl_vectors))
    with c2:
        metric_card("Patterns", wgl_vectors["pattern_label"].nunique() if "pattern_label" in wgl_vectors else 0)
    with c3:
        metric_card("Vector Lengths", wgl_vectors["num_values"].nunique() if "num_values" in wgl_vectors else 0)

    if not wgl_vectors.empty and "pattern_label" in wgl_vectors:
        pattern_counts = wgl_vectors["pattern_label"].astype(str).value_counts().reset_index()
        pattern_counts.columns = ["pattern_label", "count"]

        fig = px.bar(
            pattern_counts.head(25),
            x="pattern_label",
            y="count",
            title="Top WGL Patterns by Vector Count"
        )
        st.plotly_chart(fig, use_container_width=True)

    if not wgl_vectors.empty and "num_values" in wgl_vectors:
        length_counts = wgl_vectors["num_values"].value_counts().reset_index()
        length_counts.columns = ["num_values", "count"]

        fig = px.bar(
            length_counts,
            x="num_values",
            y="count",
            title="WGL Vector Value Length Distribution"
        )
        st.plotly_chart(fig, use_container_width=True)

    show_df(wgl_vectors.head(1000), "WGL Vector Records Sample", height=450)

# -------------------------------------------------
# Failure Localization
# -------------------------------------------------
elif page == "Failure Localization":
    st.title("Failure Localization")

    st.markdown("### SPF-based Exact Flop Localization")
    show_df(spf_localized_failures, "SPF Localized Failures")

    if not spf_localized_failures.empty and "flop_instance" in spf_localized_failures:
        fig = px.bar(
            spf_localized_failures,
            x="flop_instance",
            color="chain_name",
            title="SPF Exact Flop Failure Hotspots"
        )
        st.plotly_chart(fig, use_container_width=True)

    st.markdown("---")
    st.markdown("### Production STIL Channel-Level Localization")
    show_df(stil_localized_failures, "STIL Channel-Level Localized Failures")

    if not stil_localized_failures.empty and "estimated_location" in stil_localized_failures:
        loc_counts = stil_localized_failures["estimated_location"].value_counts().reset_index()
        loc_counts.columns = ["estimated_location", "count"]

        fig = px.bar(
            loc_counts,
            x="estimated_location",
            y="count",
            title="Production STIL Estimated Failure Locations"
        )
        st.plotly_chart(fig, use_container_width=True)

# -------------------------------------------------
# AI Anomaly Intelligence
# -------------------------------------------------
elif page == "AI Anomaly Intelligence":
    st.title("AI Anomaly Intelligence")

    st.markdown("### STIL AI Anomaly Summary")
    show_df(stil_ai_pattern_summary, "STIL AI Pattern Summary")

    if not stil_ai_pattern_summary.empty and "ai_anomaly_count" in stil_ai_pattern_summary:
        fig = px.bar(
            stil_ai_pattern_summary,
            x="pattern_label",
            y="ai_anomaly_count",
            color="ai_anomaly_rate",
            title="STIL AI Anomaly Count by Pattern"
        )
        st.plotly_chart(fig, use_container_width=True)

    st.markdown("---")
    st.markdown("### WGL AI Anomaly Summary")
    show_df(wgl_ai_pattern_summary, "WGL AI Pattern Summary")

    if not wgl_ai_pattern_summary.empty and "wgl_ai_anomaly_count" in wgl_ai_pattern_summary:
        fig = px.bar(
            wgl_ai_pattern_summary.head(25),
            x="pattern_label",
            y="wgl_ai_anomaly_count",
            color="wgl_ai_anomaly_rate",
            title="WGL AI Anomaly Count by Pattern"
        )
        st.plotly_chart(fig, use_container_width=True)

    st.markdown("---")
    show_df(ai_enriched_failures, "AI-Enriched Failure Records")

# -------------------------------------------------
# Privacy & Learning
# -------------------------------------------------
elif page == "Privacy & Learning":
    st.title("Privacy-Safe Customer Learning")

    st.markdown(
        """
        The learning layer supports two modes:

        1. **Same-design only**: uses only historical data from the same customer and same design.
        2. **Same-customer cross-design**: uses other designs from the same customer only when explicitly enabled.

        Data from other customers is never included.
        """
    )

    c1, c2 = st.columns(2)

    with c1:
        show_df(ai_recommendation_same, "Same-Design Learning Recommendation")

    with c2:
        show_df(ai_recommendation_cross, "Same-Customer Cross-Design Recommendation")

# -------------------------------------------------
# Optimized Test Recommendation
# -------------------------------------------------
elif page == "Optimized Test Recommendation":
    st.title("AI-Enhanced Optimized Test Recommendation")

    show_df(final_recommendation, "Final Recommendation Summary")

    if not final_recommendation.empty and "ai_enhanced_priority_score" in final_recommendation:
        fig = px.bar(
            final_recommendation,
            x="pattern_label",
            y="ai_enhanced_priority_score",
            color="estimated_location",
            title="AI-Enhanced Priority Score by Pattern"
        )
        st.plotly_chart(fig, use_container_width=True)

    st.markdown("### Interpretation")
    st.info(
        "The final score combines current failure evidence, privacy-safe historical learning, "
        "and AI anomaly scoring from parsed STIL vectors."
    )

# -------------------------------------------------
# Raw Data Explorer
# -------------------------------------------------
elif page == "Raw Data Explorer":
    st.title("Raw Data Explorer")

    dataset_map = {
        "Input File Summary": input_file_summary,
        "Parser Capability": parser_capability,
        "SPF Chains": spf_chains,
        "SPF Flops": spf_flops,
        "STIL Vectors": stil_vectors,
        "STIL Scan Channels": stil_scan_channels,
        "WGL Vectors": wgl_vectors,
        "SPF Localized Failures": spf_localized_failures,
        "STIL Localized Failures": stil_localized_failures,
        "AI Enriched Failures": ai_enriched_failures,
        "STIL AI Pattern Summary": stil_ai_pattern_summary,
        "WGL AI Pattern Summary": wgl_ai_pattern_summary,
        "Final Recommendation": final_recommendation,
    }

    selected = st.selectbox("Select dataset", list(dataset_map.keys()))
    df = dataset_map[selected]

    st.write(f"Rows: {len(df)}, Columns: {len(df.columns) if not df.empty else 0}")
    show_df(df, selected, height=600)
