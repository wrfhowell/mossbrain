import { Link } from "react-router-dom";

export default function FusedGrpoPage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/research">← research</Link>
      </p>

      <header className="mt-[1.45em]">
        <p className="text-muted text-[12px] font-mono">Preprint · April 2026 · RLVR Systems &amp; Kernels</p>
        <h1 className="mt-1 text-[18px] leading-snug font-normal">
          Fused Online-Softmax GRPO and Tiled Attention from Scratch: Memory-Hierarchy Analysis, Precision-Induced Policy-Ratio Drift, and Real-LLM RLVR Dynamics
        </h1>
        <p className="mt-2 text-muted text-[13px]">
          Will Howell ·{" "}
          <a href="/research/fused-grpo-systems.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            download preprint (PDF)
          </a>
        </p>
      </header>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">Abstract</h2>
        <p className="mt-1">
          Reinforcement learning with verifiable rewards (RLVR) via Group Relative Policy Optimization (GRPO) faces coupled systems and numerical bottlenecks: materializing [BT, V] logit tensors exhausts GPU HBM at modern 150k+ vocabularies, while 7-bit-mantissa BF16 log-sum-exp (LSE) accumulation silently corrupts policy ratios even when trainer and rollout weights are identical.
        </p>
        <p className="mt-2">
          We implement tiled FlashAttention-2 and fused chunked online-softmax GRPO + Schulman K3 KL kernels from scratch in both C11/ARM64-NEON (Apple M2 Pro, strictly apples-to-apples 4-row register blocking in both arms) and Triton CUDA forward+backward autograd (NVIDIA A100-SXM4-80GB, real Qwen2.5-1.5B LM-head geometry V = 151,936, D = 1,536). On Apple M2 Pro, tiled attention achieves <strong>1.51× speedup</strong> and <strong>3.94× DRAM reduction</strong> (N = 4096), while apples-to-apples fused GRPO cuts scratchpad memory <strong>12,985×</strong> (512 MB → 40.4 KB) with a pure memory-hierarchy speedup growing monotonically to <strong>1.086×</strong> as logits spill out of L2. On NVIDIA A100-80GB, our Triton fused autograd kernel (grad_H parity 5.30 × 10^-9) cuts peak activation VRAM <strong>205×</strong> at BT = 16,384 (37.54 GB → 183 MB) and completes cleanly at BT = 32,768 (724 MB) where materialized PyTorch <strong>OOMs (&gt;80 GB)</strong>. Auditing real <strong>Qwen/Qwen2.5-1.5B-Instruct</strong> GSM8K completions (47 trajectories, 7,451 tokens, V = 151,936, identical weights) confirms that BF16 tiled LSE trips <strong>89.36% of 64-token windows</strong> and <strong>95.74% of full trajectories</strong> past epsilon = 0.2 (PyTorch native BF16 sum: 85.11%), whereas FP32 fused LSE and 10-bit FP16 LSE both hit <strong>0.00%</strong>. Finally, across 12 end-to-end RLVR training runs on real <strong>Qwen/Qwen2.5-0.5B-Instruct</strong> (46,080 Countdown rollouts, 3 seeds × 4 arms), signed K1 KL collapses all 3/3 seeds to <strong>0.00% test accuracy</strong> and <strong>159.6-token max-length gibberish</strong> (16/180 negative-KL steps), whereas Schulman K3 achieves 0/180 negative-KL steps and boosts held-out accuracy 22× (0.63% → 13.96%), with Dr.GRPO reducing gradient-norm volatility <strong>26.1×</strong>.
        </p>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">1. Hardware Kernels: Apples-to-Apples C11/NEON &amp; A100-80GB Triton CUDA</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">Kernel Benchmark</th>
                <th className="py-1.5 px-1.5 text-right">Materialized</th>
                <th className="py-1.5 px-1.5 text-right">Fused / Tiled</th>
                <th className="py-1.5 pl-1.5 text-right">Memory Cut</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">M2 Pro C11 Attention (N=4096, d=64)</td>
                <td className="py-1.5 px-1.5 text-right">203.4 ms / 64 MB</td>
                <td className="py-1.5 px-1.5 text-right">134.5 ms / 81 KB (1.51×)</td>
                <td className="py-1.5 pl-1.5 text-right font-bold">809.1×</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">M2 Pro C11 GRPO+K3 (V=65k, T=1024, same dot4)</td>
                <td className="py-1.5 px-1.5 text-right">1165.6 ms / 512 MB</td>
                <td className="py-1.5 px-1.5 text-right">1073.1 ms / 40.4 KB (1.086×)</td>
                <td className="py-1.5 pl-1.5 text-right font-bold">12,985×</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">A100-80GB Triton GRPO+K3 (V=151,936, BT=16k)</td>
                <td className="py-1.5 px-1.5 text-right">223.5 ms / 37.54 GB</td>
                <td className="py-1.5 px-1.5 text-right">314.2 ms / 183.1 MB</td>
                <td className="py-1.5 pl-1.5 text-right font-bold">205.1×</td>
              </tr>
              <tr className="border-b border-black bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">A100-80GB Triton GRPO+K3 (V=151,936, BT=32k)</td>
                <td className="py-1.5 px-1.5 text-right">OOM (&gt;80 GB)</td>
                <td className="py-1.5 px-1.5 text-right">625.8 ms / 723.8 MB</td>
                <td className="py-1.5 pl-1.5 text-right">Avoids OOM</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/fused-grpo/fig1_attention_memory_roofline.svg" alt="Attention memory roofline" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 1. Tiled FlashAttention-2 latency, scratchpad memory, and 3.94× DRAM traffic reduction on Apple M2 Pro.
          </figcaption>
        </figure>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/fused-grpo/fig2_fused_grpo_memory.svg" alt="Fused chunked GRPO memory scaling on M2 Pro and A100-80GB" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 2. Apples-to-apples C11/NEON scratch reduction (12,985×) and NVIDIA A100-80GB Triton CUDA peak activation VRAM vs. materialized PyTorch at V = 151,936.
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">2. Real Qwen2.5-1.5B BF16 Drift &amp; 3-Seed Qwen2.5-0.5B RLVR</h2>
        <p className="mt-1">
          On 47 real Qwen/Qwen2.5-1.5B-Instruct GSM8K completions (7,451 tokens, identical weights), BF16 tiled LSE introduces a +0.00572/token systematic one-sided bias (18.6× larger than FP32 LSE) that compounds across sequence length to trip 95.74% of full trajectories past epsilon = 0.2, while FP16 (10-bit mantissa) and FP32 fused LSE both remain at 0.00%. In 3-seed end-to-end RLVR training on real Qwen/Qwen2.5-0.5B-Instruct (46,080 Countdown rollouts, N = 160 held-out test), signed K1 KL drives 3/3 seeds into total collapse (0.00% test accuracy, 159.6-token gibberish), while Schulman K3 lifts accuracy to 13.96 ± 1.44% (0/180 negative-KL steps) and Dr.GRPO reduces gradient-norm volatility 26.1× while exposing the L_max/|o_i| (9.27×) effective learning-rate coupling practitioners must account for when porting hyperparameters.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/fused-grpo/fig3_precision_ratio_drift.svg" alt="Qwen2.5-1.5B GSM8K precision-induced policy-ratio drift" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 3. Real Qwen2.5-1.5B-Instruct (V = 151,936) GSM8K policy-ratio drift under identical weights: 95.74% full-trajectory clipping in BF16 LSE vs. 0.00% in FP32 fused LSE and 10-bit FP16.
          </figcaption>
        </figure>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/fused-grpo/fig4_rlvr_training_dynamics.svg" alt="Real 3-seed Qwen2.5-0.5B-Instruct Countdown RLVR dynamics" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 4. Three-seed real Qwen/Qwen2.5-0.5B-Instruct Countdown RLVR on A100-80GB: K1 3/3-seed collapse (0.0%, 160-tok gibberish) vs. K3 stability and 26.1× lower Dr.GRPO gradient volatility.
          </figcaption>
        </figure>
        <p className="mt-3">
          <a href="/research/fused-grpo-systems.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            Read the full 6-page preprint PDF →
          </a>
        </p>
      </section>
    </main>
  );
}
